import { Buffer } from 'node:buffer';
import {createHmac,timingSafeEqual} from 'node:crypto';

const keyFor=(key,purpose)=>{
  if(!key || key.length<32) throw new Error('Store secret unavailable');
  return createHmac('sha256',key).update('adam-store/v1/'+purpose).digest();
};
const sign=(key,id,until)=>createHmac('sha256',keyFor(key,'read-order')).update(JSON.stringify([id,until])).digest('base64url');
export const guestKey=(key,nonce)=>'guest-'+createHmac('sha256',keyFor(key,'guest-checkout')).update(nonce).digest('hex');
export function issueAccess(key,id,now=Date.now()){
  const until=Math.trunc(now/1000)+30*86400;
  return until+'.'+sign(key,id,until);
}
export function validAccess(key,id,token,now=Date.now()){
  if(typeof token!=='string'||!/^\d{10}\.[a-zA-Z0-9_-]{43}$/.test(token))return false;
  const [until,signature]=token.split('.');
  if(Number(until)<=Math.floor(now/1000))return false;
  return timingSafeEqual(Buffer.from(signature),Buffer.from(sign(key,id,Number(until))));
}

const pick=(fields,keys)=>Object.fromEntries(keys.filter(k=>fields[k]!==undefined).map(k=>[k,fields[k]]));
export const storefrontProduct=fields=>pick(fields,['ProductId','SKU','Name','Category','Brand','ImagePath','InStock','StockQuantity','Price','PriceIncludesVat','PriceDate','Currency','SpecificationText','Description','DataOrigin']);
export function shareOrder(fields){
  const order=pick(fields,['OrderId','OrderNumber','Status','Created','Amount','VatAmount','Total','Currency','PaymentMode','PaymentStatus','TrackingNumber','ConfirmationEmailStatus']);
  const rows=JSON.parse(fields.LineItemsJson);
  order.LineItemsJson=JSON.stringify(rows.map(row=>pick(row,['Name','ProductId','Quantity','UnitPriceAgorot','SKU'])));
  return order;
}
export function shareInvoice(order,invoice){
  if(!invoice || invoice.OrderId!==order.OrderId || !order.InvoiceId || invoice.InvoiceId!==order.InvoiceId ||
      !['issued','paid'].includes(invoice.Status) || !invoice.InvoiceNumber || Number(invoice.Total)!==Number(order.Total))return null;
  return {...pick(invoice,['InvoiceNumber','IssueDate','Total','VatAmount','Amount','Currency','Status']),LineItemsJson:shareOrder(invoice).LineItemsJson};
}

// Per-worker burst protection. The ERP also serializes all writes and enforces idempotency.
const requests=new Map();
export function allowGuest(key,ip,now=Date.now()){
  const bucket=Math.floor(now/600000);
  const id=createHmac('sha256',keyFor(key,'throttle')).update(ip || 'anonymous').digest('hex');
  for(const [k,v] of requests) if(v.bucket!==bucket)requests.delete(k);
  const count=requests.get(id)?.count||0;
  if(count>=5 || requests.size>=250)return false;
  requests.set(id,{bucket,count:count+1});
  return true;
}
