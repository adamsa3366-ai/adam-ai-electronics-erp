import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { URL } from 'node:url';
import { previewQuery } from '../src/lib/erp-query.js';
const data=JSON.parse(readFileSync(new URL('../src/data/erp-preview.json',import.meta.url),'utf8'));
const run=request=>previewQuery(data,request,'2026-12-15T12:00:00Z');
test('all catalog pages contain each of the 400 products exactly once',()=>{
  const ids=[];let cursor;let calls=0;
  do{const result=run({action:'list',table:'Products',pageSize:25,cursor});assert.equal(result.ok,true);ids.push(...result.records.map(r=>r.fields.ProductId));cursor=result.nextCursor;calls++;assert.ok(calls<=16);}while(cursor);
  assert.equal(ids.length,400);assert.equal(new Set(ids).size,400);
});
test('search identifies exact product and reports no invented result',()=>{
  assert.equal(run({action:'list',table:'Products',search:'DEMO-0400'}).records[0].fields.ProductId,'DEMO-0400');
  assert.equal(run({action:'list',table:'Products',search:'not-a-product'}).total,0);
  assert.equal(run({action:'get',table:'Customers',id:'DEMO-0001'}).error.code,'NOT_FOUND');
});
test('malformed preview cursors fail instead of silently changing the page',()=>{
  for(const cursor of ['wrong','preview:NaN','preview:-1','preview:1.2'])assert.equal(run({action:'list',table:'Products',cursor}).ok,false);
});
test('drafts do not count as paid revenue or issued unpaid invoices',()=>{
  const result=run({action:'dashboard'});assert.equal(result.data.paidAgorot,0);assert.equal(result.data.openAgorot,0);assert.equal(result.data.draftCount,12);assert.equal(result.data.queuedCount,0);assert.equal(result.data.productCount,400);
});
test('preview mutations, documents and chat cannot pretend to succeed or change data',()=>{
  const before=JSON.stringify(data);
  for(const action of ['create','update','transition','generate_document','chat'])assert.equal(run({action,table:'Customers',payload:{Name:'Fake'}}).error.code,'PREVIEW_READ_ONLY');
  assert.equal(JSON.stringify(data),before);
});
