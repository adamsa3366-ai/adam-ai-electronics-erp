export function productImage(value) {
  return /^https:\/\/(?:(?:www|cdn)\.)?bug\.co\.il\/images\/site\/products\/[A-Za-z0-9_.-]+$/i.test(String(value ?? '')) ? value : null;
}

export function salesCheckoutSelection(search) {
  if (!search || !('quote' in search)) return null;
  const { product, quantity, quote } = search;
  if (typeof product !== 'string' || !/^BUG-[0-9]{4,12}$/.test(product) ||
      typeof quote !== 'string' || !/^[a-f0-9]{10,40}$/.test(quote) ||
      !/^[1-9][0-9]?$/.test(String(quantity))) return { invalid: true };
  return { quantities: { [product]: Number(quantity) }, orderKey: `sales-quote-${quote}` };
}
export function cartSummary(products, quantities) {
  const byId=new Map(products.map(row=>[row.fields.ProductId,row.fields]));
  const lines=Object.entries(quantities).map(([ProductId,Quantity])=>{
    const product=byId.get(ProductId);
    if(!product || product.IsSynthetic || !Number.isSafeInteger(Quantity) || Quantity<1 || Quantity>Number(product.StockQuantity) || !product.InStock) throw new Error('המלאי השתנה. יש לעדכן את הסל.');
    const unitAgorot=Math.round(Number(product.Price)*100);
    if(!Number.isSafeInteger(unitAgorot) || unitAgorot<=0 || !Number.isSafeInteger(unitAgorot*Quantity)) throw new Error('מחיר המוצר אינו זמין.');
    return {ProductId,Quantity,product,lineAgorot:unitAgorot*Quantity};
  });
  const grossAgorot=lines.reduce((sum,line)=>sum+line.lineAgorot,0);
  if(!Number.isSafeInteger(grossAgorot)) throw new Error('הסכום חורג מהטווח המותר.');
  return {lines,grossAgorot,payloadLines:lines.map(({ProductId,Quantity})=>({ProductId,Quantity}))};
}
