import { createServerFn } from '@tanstack/react-start';
import { secrets } from 'base44:runtime';
import { z } from 'zod';
import { requireUser } from '@/lib/auth-middleware';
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

export const erpRequest=createServerFn({method:'POST'}).middleware([requireUser]).validator(requestSchema).handler(async ({data,context})=>{
  if (context.user.id!=='REPLACE_BASE44_OWNER_ID') return {ok:false,error:{code:'FORBIDDEN',message:'הגישה למערכת מותרת לבעלים בלבד'}};
  if (JSON.stringify(data).length>60000) return {ok:false,error:{code:'INPUT_TOO_LARGE',message:'הבקשה גדולה מדי'}};
  let endpoint=secrets.get('ERP_API_URL'); const key=secrets.get('ERP_API_KEY');
  if(secrets.get('ERP_USE_RUNTIME_ENDPOINT')==='true'){try{endpoint=(await liveOrigin(context))+'/webhook/school-erp-api-v1';}catch{return {ok:false,error:{code:'UPSTREAM_UNAVAILABLE',message:'חיבור סביבת הבדיקה מתחדש. אפשר לרענן בעוד מספר שניות',retryable:true}};}}
  if (!endpoint || !key) return {...previewQuery(previewData,data,new Date().toISOString()),mode:'preview',writesEnabled:false};
  try {
  const url=new URL(endpoint);
  if (url.protocol!=='https:' || url.pathname!=='/webhook/school-erp-api-v1' || url.username || url.password || url.search || url.hash) return {ok:false,error:{code:'SERVICE_CONFIGURATION',message:'חיבור השירות דורש הגדרה תקינה'}};
  const response=await fetch(url.href,{method:'POST',headers:{'content-type':'application/json','x-erp-api-key':key},body:JSON.stringify({...data,actorId:context.user.id}),signal:AbortSignal.timeout(45000),redirect:'manual'});
  if (!response.headers.get('content-type')?.includes('application/json')) return {ok:false,error:{code:'UPSTREAM_UNAVAILABLE',message:'לא התקבלה תשובה תקינה משירות הנתונים'}};
  const text=await response.text();if(text.length>2000000) return {ok:false,error:{code:'RESPONSE_TOO_LARGE',message:'תשובת השירות גדולה מדי'}};
  const result=JSON.parse(text);
  if (!response.ok || result.ok!==true) return {ok:false,requestId:result.requestId,error:{code:result.error?.code ?? 'UPSTREAM_UNAVAILABLE',message:({'NOT_FOUND':'הרשומה לא נמצאה','CONFLICT':'הרשומה השתנתה. יש לרענן ולנסות שוב','VALIDATION_ERROR':'יש לבדוק את פרטי הבקשה','LOCK_BUSY':'מתבצעת פעולה אחרת. אפשר לנסות שוב בעוד רגע'})[result.error?.code] ?? 'הפעולה לא הושלמה. אפשר לרענן ולנסות שוב',retryable:!!result.error?.retryable}};
  return {...result,mode:'live',writesEnabled:result.writesEnabled!==false};
  } catch {
    return {ok:false,error:{code:'UPSTREAM_UNAVAILABLE',message:'שירות הנתונים אינו זמין כרגע. אפשר לרענן ולנסות שוב',retryable:true}};
  }
});
