import test from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {loadQuote,orderLines,quoteOrderId} from '../src/lib/store-order.mjs';

const selection={orderKey:'sales-quote-a1b2c3d4e5',quantities:{'BUG-123456':2}};
const actor='test-user';
const id='ORDER-'+createHash('sha256').update(JSON.stringify([actor,'Orders',selection.orderKey])).digest('hex').slice(0,24);
const order={OrderId:id,IdempotencyKey:selection.orderKey,LineItemsJson:JSON.stringify([
  {Name:'Laptop',ProductId:'BUG-123456',Quantity:2,UnitPriceAgorot:12345},
  {Name:'Case',Quantity:1,UnitPriceAgorot:1999}
])};

test('order ID follows the n8n business key scoped to the signed-in user',async()=>{
  assert.equal(await quoteOrderId(actor,selection.orderKey),id);
  assert.notEqual(await quoteOrderId('other',selection.orderKey),id);
});
test('saved quantities and unit prices survive catalog changes',()=>{
  assert.deepEqual(orderLines(order).map(row=>row.lineAgorot),[24690,1999]);
  for(const json of ['not JSON','[{}]','null','[{"Name":"bad","Quantity":-1,"UnitPriceAgorot":1}]']){
    assert.deepEqual(orderLines({LineItemsJson:json}),[]);
  }
});
test('reopening a completed quote only shows the stored order, even for a removed item',async()=>{
  const get=async table=>{if(table==='Products') throw new Error('missing');return {ok:true,data:{fields:order}};};
  const result=await loadQuote(selection,actor,get);
  assert.equal(result.order,order);
  assert.equal(result.writesEnabled,false);
});
test('new quote reads exactly one product and one order in parallel with no list calls',async()=>{
  const calls=[];
  let finish;
  const pending=new Promise(resolve=>{finish=resolve;});
  const get=async(table,id)=>{
    calls.push([table,id]);
    if(table==='Orders')return pending;
    finish({ok:false,error:{code:'NOT_FOUND'}});
    return {ok:true,data:{fields:{ProductId:id}},writesEnabled:true};
  };
  const result=await loadQuote(selection,actor,get);
  assert.equal(result.records.length,1);
  assert.deepEqual(calls,[['Orders',id],['Products','BUG-123456']]);
});
test('malformed quotes, upstream errors and mismatched orders never enable checkout',async()=>{
  const invalid=await loadQuote({invalid:true},actor,()=>assert.fail());
  assert.equal(invalid.writesEnabled,false);
  for(const response of [{ok:false,error:{code:'UPSTREAM_UNAVAILABLE'}},{ok:true,data:{fields:{...order,IdempotencyKey:'different'}}}]){
    const result=await loadQuote(selection,actor,async()=>response);
    assert.equal(result.ok,false);
  }
});
