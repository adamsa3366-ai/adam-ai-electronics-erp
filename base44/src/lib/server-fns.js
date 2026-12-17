import { createServerFn } from '@tanstack/react-start';
import { secrets } from 'base44:runtime';
import { z } from 'zod';

import previewData from '@/data/erp-preview.json';
import { previewQuery } from '@/lib/erp-query';
import { liveOrigin } from '@/lib/erp-transport.server';

const table=z.enum(['Customers','Leads','Products','Orders','Invoices','Tasks','Shipments']);
const id=z.string().min(1).max(100).regex(/^[A-Za-z0-9_-]+$/);
const date=z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const requestSchema=z.discriminatedUnion('action',[
  z.object({action:z.literal('list'),table,pageSize:z.number().int().min(1).max(100).default(25),cursor:z.string().max(2000).nullable().optional(),search:z.string().max(120).default(''),status:z.string().max(40).default('')}).strict(),
  z.object({action:z.literal('get'),table,id}).strict(),
  z.object({action:z.literal('dashboard'),periodStart:date.optional(),periodEnd:date.optional()}).strict(),
  z.object({action:z.literal('create'),table,payload:z.record(z.string(),z.unknown()),idempotencyKey:id}).strict(),
  z.object({action:z.literal('update'),table,id,payload:z.record(z.string(),z.unknown()),expectedVersion:z.number().int().positive()}).strict(),
  z.object({action:z.literal('transition'),table,id,nextStatus:z.string().min(1).max(40),expectedVersion:z.number().int().positive()}).strict(),
  z.object({action:z.literal('generate_document'),id,idempotencyKey:id}).strict(),
  z.object({action:z.literal('chat'),message:z.string().trim().min(1).max(4000),sessionId:id.max(80)}).strict(),
]);

import { getRequest, setResponseHeader } from '@tanstack/react-start/server';
import {allowGuest,guestKey,issueAccess,validAccess,shareInvoice,shareOrder,storefrontProduct} from './order-access.server.mjs';

const ownerId='REPLACE_BASE44_OWNER_ID';
async function owner(context){
  if(!getRequest().headers.get('authorization'))return false;
  const user=await context.getBase44().auth.me().catch(()=>null);
  return user?.id===ownerId;
}
function protect(){
  setResponseHeader('Cache-Control','private, no-store');
  setResponseHeader('Referrer-Policy','no-referrer');
}
const denied=()=>({ok:false,error:{code:'FORBIDDEN',message:'יש לפתוח את הקישור האישי שניתן בסיום הרכישה.'}});
const offline=()=>({ok:false,error:{code:'UNAVAILABLE',message:'לא ניתן להשלים את הפעולה כרגע. אפשר לנסות שוב.'}});

export const erpRequest=createServerFn({method:'POST'}).validator(requestSchema).handler(async ({data,context})=>{
  protect();
  const internal=await owner(context);
  if(internal){
    if(data.action==='create' && data.table==='Orders' && data.payload.Checkout){
      data.payload.Checkout.PayerEmail='owner@example.invalid';
      if(data.payload.CustomerId==='email-checkout')data.payload.CustomerId='CUST-DEMO-OWNER';
    }
    return callErp(context,data);
  }
  if (data.table==='Products' && ['get','list'].includes(data.action)){
    if(data.action==='get' && !/^BUG-\d{4,12}$/.test(data.id))return denied();
    const result=await callErp(context,data);
    if(!result.ok || result.mode!=='live')return offline();
    const rows=(data.action==='list'?result.records:[result.data])
      .filter(r=>r?.fields && /^BUG-\d+$/.test(r.fields.ProductId) && !r.fields.IsSynthetic)
      .map(r=>({fields:storefrontProduct(r.fields)}));
    if(data.action==='get' && !rows.length)return denied();
    return {ok:true,mode:'live',writesEnabled:false,guest:true,
      ...(data.action==='list'?{records:rows,nextCursor:result.nextCursor}:{data:rows[0]})};
  }
  if(['list','get','dashboard'].includes(data.action)){
    const source={...previewData,Orders:previewData.Orders.map((o,i)=>({...o,OrderNumber:String(900000001+i)})),Shipments:[]};
    return {...previewQuery(source,data,new Date().toISOString()),mode:'preview',writesEnabled:false,guest:true};
  }
  return denied();
});

const guestSchema=z.object({
  nonce:z.string().uuid(),
  lines:z.array(z.object({ProductId:z.string().regex(/^BUG-\d{4,12}$/),Quantity:z.number().int().min(1).max(99)}).strict()).min(1).max(20),
  consent:z.literal(true)
}).strict();
const signingKey=()=>secrets.get('STORE_LINK_KEY')||secrets.get('ERP_API_KEY');
export const guestCheckout=createServerFn({method:'POST'}).validator(guestSchema).handler(async ({data,context})=>{
  protect();
  const key=signingKey();
  if(!allowGuest(key,getRequest().headers.get('cf-connecting-ip')))return {ok:false,error:{message:'בוצעו כמה ניסיונות ברצף. יש להמתין כמה דקות ולנסות שוב.'}};
  if(new Set(data.lines.map(x=>x.ProductId)).size!==data.lines.length)return denied();
  const idempotencyKey=guestKey(key,data.nonce);
  const request={action:'create',table:'Orders',idempotencyKey,payload:{
    CustomerId:'CUST-DEMO-OWNER',Lines:data.lines,Notes:'רכישת אורח באתר',
    Checkout:{PayerName:'לקוח אורח',PayerEmail:'owner@example.invalid',ShippingAddress:'איסוף עצמי בחנות',DemoConsent:true}
  }};
  let result=await callErp(context,request);
  // Retry only an explicitly rejected lock. Never change the idempotency key.
  for(const delay of [1500,3200]){
    if(result.error?.code!=='LOCK_BUSY')break;
    await new Promise(resolve=>setTimeout(resolve,delay));
    result=await callErp(context,request);
  }
  if(!result.ok)return {ok:false,error:{message:result.error?.message??'יש לנסות שוב.'}};
  const row=result.data?.fields;
  if(!/^ORDER-GUEST-[a-f0-9]{24}$/.test(row?.OrderId) || row.IdempotencyKey!==idempotencyKey || row.PaymentStatus!=='simulated_paid')return offline();
  return {ok:true,order:shareOrder(row),access:issueAccess(key,row.OrderId)};
});

const accessSchema=z.object({id,access:z.string().max(80).default(''),invoice:z.boolean().default(false)}).strict();
export const privateOrder=createServerFn({method:'POST'}).validator(accessSchema).handler(async ({data,context})=>{
  protect();
  const key=signingKey();
  const personal=validAccess(key,data.id,data.access);
  if(!personal && !await owner(context))return denied();
  const result=await callErp(context,{action:'get',table:'Orders',id:data.id});
  const row=result.data?.fields;
  if(!result.ok || !row || row.OrderId!==data.id)return offline();
  if(data.invoice){
    if(!row.InvoiceId)return {ok:true,invoice:null};
    const inv=await callErp(context,{action:'get',table:'Invoices',id:row.InvoiceId});
    return {ok:true,invoice:shareInvoice(row,inv.data?.fields)};
  }
  return {ok:true,access:personal?data.access:issueAccess(key,row.OrderId),data:{fields:personal?shareOrder(row):row},personal};
});

async function callErp(context,data){
  if (JSON.stringify(data).length>60000) return {ok:false,error:{code:'INPUT_TOO_LARGE',message:'הבקשה גדולה מדי'}};
  let endpoint=secrets.get('ERP_API_URL'); const key=secrets.get('ERP_API_KEY');
  if(secrets.get('ERP_USE_RUNTIME_ENDPOINT')==='true'){try{endpoint=(await liveOrigin(context))+'/webhook/school-erp-api-v1';}catch{return {ok:false,error:{code:'UPSTREAM_UNAVAILABLE',message:'חיבור סביבת הבדיקה מתחדש. אפשר לרענן בעוד מספר שניות',retryable:true}};}}
  if (!endpoint || !key) return {...previewQuery(previewData,data,new Date().toISOString()),mode:'preview',writesEnabled:false};
  try {
  const url=new URL(endpoint);
  if (url.protocol!=='https:' || url.pathname!=='/webhook/school-erp-api-v1' || url.username || url.password || url.search || url.hash) return {ok:false,error:{code:'SERVICE_CONFIGURATION',message:'חיבור השירות דורש הגדרה תקינה'}};
  const response=await fetch(url.href,{method:'POST',headers:{'content-type':'application/json','x-erp-api-key':key},body:JSON.stringify({...data,actorId:ownerId}),signal:AbortSignal.timeout(45000),redirect:'manual'});
  if (!response.headers.get('content-type')?.includes('application/json')) return {ok:false,error:{code:'UPSTREAM_UNAVAILABLE',message:'לא התקבלה תשובה תקינה משירות הנתונים'}};
  const text=await response.text();if(text.length>2000000) return {ok:false,error:{code:'RESPONSE_TOO_LARGE',message:'תשובת השירות גדולה מדי'}};
  const result=JSON.parse(text);
  if (!response.ok || result.ok!==true) return {ok:false,requestId:result.requestId,error:{code:result.error?.code ?? 'UPSTREAM_UNAVAILABLE',message:({'NOT_FOUND':'הרשומה לא נמצאה','CONFLICT':'הרשומה השתנתה. יש לרענן ולנסות שוב','VALIDATION_ERROR':'יש לבדוק את פרטי הבקשה','LOCK_BUSY':'מתבצעת פעולה אחרת. אפשר לנסות שוב בעוד רגע'})[result.error?.code] ?? 'הפעולה לא הושלמה. אפשר לרענן ולנסות שוב',retryable:!!result.error?.retryable}};
  return {...result,mode:'live',writesEnabled:result.writesEnabled!==false};
  } catch {
    return {ok:false,error:{code:'UPSTREAM_UNAVAILABLE',message:'שירות הנתונים אינו זמין כרגע. אפשר לרענן ולנסות שוב',retryable:true}};
  }
}
