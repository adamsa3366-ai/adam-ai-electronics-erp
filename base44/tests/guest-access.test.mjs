import test from 'node:test';
import assert from 'node:assert/strict';
import {guestKey,issueAccess,validAccess,shareInvoice,shareOrder,storefrontProduct,allowGuest} from '../src/lib/order-access.server.mjs';

const key='x'.repeat(64), now=1800000000000;
test('personal links are scoped to one order, expire and fail closed',()=>{
  const token=issueAccess(key,'ORDER-A',now);
  assert(validAccess(key,'ORDER-A',token,now));
  for(const wrong of ['',null,token.slice(1),token+'x',token.split('.')[0]+'.'+'a'.repeat(43)])assert(!validAccess(key,'ORDER-A',wrong,now));
  assert(!validAccess(key,'ORDER-B',token,now));
  assert(!validAccess(key,'ORDER-A',token,now+30*86400000));
  assert(!validAccess('y'.repeat(64),'ORDER-A',token,now));
  assert.match(guestKey(key,'one'),/^guest-[a-f0-9]{64}$/);
  assert.notEqual(guestKey(key,'one'),guestKey(key,'two'));
});
test('guest projection never returns the owner identity, delivery data or internal files',()=>{
  const order={OrderId:'ORDER-A',PayerEmail:'sensitive',PayerName:'sensitive',ShippingAddress:'sensitive',CustomerId:'sensitive',InvoiceId:'I1',IdempotencyKey:'sensitive',Total:100,LineItemsJson:JSON.stringify([{Name:'Test',Quantity:1,UnitPriceAgorot:10000,Notes:'sensitive'}])};
  const doc={...order,InvoiceNumber:'0001',Status:'issued',PdfUrl:'sensitive',DriveFileId:'sensitive'};
  for(const response of [shareOrder(order),shareInvoice(order,doc),storefrontProduct({Name:'test',Notes:'sensitive'})])assert(!JSON.stringify(response).includes('sensitive'));
  assert(shareInvoice(order,doc).InvoiceNumber==='0001');
  for(const change of [{OrderId:'other'},{InvoiceId:'other'},{Total:0},{Status:'new'}])assert.equal(shareInvoice(order,{...doc,...change}),null);
});
test('anonymous attempts are limited per time window',()=>{
  for(let i=0;i<5;i++)assert(allowGuest(key,'test',now));
  assert(!allowGuest(key,'test',now));
  assert(allowGuest(key,'test',now+600000));
});
