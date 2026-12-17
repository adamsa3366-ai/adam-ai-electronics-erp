import test from 'node:test';
import assert from 'node:assert/strict';
import { totalsFromLines, safeDocumentUrl, displayDate } from '../src/lib/erp-model.js';
const line=(price,quantity=1)=>({UnitPriceAgorot:price,Quantity:quantity});
test('dates follow dd/mm/yyyy in the required Israeli time zone',()=>{
  assert.equal(displayDate('2026-12-15'),'15/12/2026');
  assert.equal(displayDate('2026-12-31T23:30:00Z'),'01/01/2027');
});
test('approved gross ₪100 example reconciles exactly',()=>{
  assert.deepEqual(totalsFromLines([line(10000)],'2026-12-15'),{grossAgorot:10000,netAgorot:8475,vatAgorot:1525,ratePercent:18});
});
test('historical VAT boundary follows lecturer guide',()=>{
  assert.deepEqual(totalsFromLines([line(10000)],'2024-12-31'),{grossAgorot:10000,netAgorot:8547,vatAgorot:1453,ratePercent:17});
  assert.equal(totalsFromLines([line(10000)],'2025-01-01').ratePercent,18);
});
test('multi-line quantities and fractional shekels reconcile at document level',()=>{
  const sums=totalsFromLines([line(1999,3),line(1,5),line(10000,2)],'2026-12-15');
  assert.equal(sums.grossAgorot,26002);assert.equal(sums.netAgorot+sums.vatAgorot,26002);
});
test('rounding remains consistent across small and large amounts at both rates',()=>{
  for(const date of ['2024-12-31','2026-12-15'])for(const gross of [0,1,2,3,17,18,99,100,101,9999,10000,987654321]){
    const r=totalsFromLines([line(gross)],date);assert.equal(r.netAgorot+r.vatAgorot,gross);assert.ok(Number.isSafeInteger(r.vatAgorot));assert.ok(Math.abs(r.netAgorot-gross*100/(100+r.ratePercent))<=0.5);
  }
});
test('rejects impossible dates, unsafe amounts and malformed quantities',()=>{
  for(const date of ['2026-02-30','2025-02-29','bad','2026-13-01'])assert.throws(()=>totalsFromLines([line(10000)],date));
  for(const l of [line(-1),line(1,0),line(1,1.5),line(Infinity),line(1e12),line(1.5)])assert.throws(()=>totalsFromLines([l],'2026-12-15'));
  assert.throws(()=>totalsFromLines([],'2026-12-15'));
});
test('document links accept only expected Drive file URLs',()=>{
  assert.equal(safeDocumentUrl('https://drive.google.com/file/d/demo_id/view'),'https://drive.google.com/file/d/demo_id/view');
  for(const url of ['javascript:alert(1)','https://evil.test/file/d/id/view','https://drive.google.com.evil.test/file/d/id/view','http://drive.google.com/file/d/id/view','https://drive.google.com/redirect?url=evil'])assert.equal(safeDocumentUrl(url),null);
});
