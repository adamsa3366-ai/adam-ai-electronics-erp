// Same stable business ID as the Orders branch of erpApiWriteMeta.
export async function quoteOrderId(actorId,orderKey) {
  const input = JSON.stringify([actorId,'Orders',orderKey]);
  const digest = await globalThis.crypto.subtle.digest('SHA-256',new globalThis.TextEncoder().encode(input));
  return 'ORDER-'+Array.from(new Uint8Array(digest,0,12),byte=>byte.toString(16).padStart(2,'0')).join('');
}

export function orderLines(order) {
  let rows;
  try { rows=JSON.parse(order.LineItemsJson); } catch { return []; }
  if (!Array.isArray(rows) || !rows.every(row=>row?.Name && Number.isSafeInteger(row.Quantity) && row.Quantity>0 &&
    Number.isSafeInteger(row.UnitPriceAgorot) && row.UnitPriceAgorot>=0 &&
    Number.isSafeInteger(row.UnitPriceAgorot*row.Quantity))) return [];
  return rows.map(row=>({...row,lineAgorot:row.Quantity*row.UnitPriceAgorot}));
}

export async function loadQuote(selection,actorId,get) {
  if (selection.invalid) return {ok:true,records:[],writesEnabled:false};
  const id=await quoteOrderId(actorId,selection.orderKey);
  const [order,product]=await Promise.all([
    get('Orders',id),get('Products',Object.keys(selection.quantities)[0]).catch(()=>null)
  ]);
  if (order.ok) {
    const saved=order.data?.fields;
    if (saved?.OrderId!==id || saved.IdempotencyKey!==selection.orderKey) {
      return {ok:false,error:{message:'לא ניתן לאמת את ההזמנה המקושרת.'}};
    }
    return {ok:true,order:saved,records:[],writesEnabled:false};
  }
  if (order.error?.code!=='NOT_FOUND') return order;
  if (!product) return {ok:false,error:{message:'לא ניתן לקבל את פרטי המוצר. נסו שוב.'}};
  return product.ok ? {...product,records:[product.data]} : product;
}
