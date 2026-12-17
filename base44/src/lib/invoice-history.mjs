// Only the original failed seed and negative trigger fixtures qualify.
export function isHistoricalTest(fields) {
  return fields?.Status === 'error' && !fields.PdfUrl &&
    /^(?:DEMO-INVOICE-00(?:0[2-9]|1[0-2])|TEST-CREATED-INVALID-20261215)$/.test(fields.InvoiceId);
}
