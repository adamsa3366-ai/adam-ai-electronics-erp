import test from 'node:test';
import assert from 'node:assert/strict';
import { isHistoricalTest } from '../src/lib/invoice-history.mjs';

test('only failed historical fixtures without a document are grouped', () => {
  for (let i=2;i<=12;i++) assert.ok(isHistoricalTest({Status:'error',InvoiceId:'DEMO-INVOICE-'+String(i).padStart(4,'0')}));
  const fixture={Status:'error',InvoiceId:'TEST-CREATED-INVALID-20261215'};
  assert.ok(isHistoricalTest(fixture));
  for (const change of [{Status:'issued'},{PdfUrl:'file'},{InvoiceId:'DEMO-INVOICE-0013'},{InvoiceId:'TEST-NEW'},{InvoiceId:'INV-0001'}])
    assert.equal(isHistoricalTest({...fixture,...change}),false);
});
