import { erpRequest } from './server-fns';

export async function loadStoreCatalog() {
  const products = new Map();
  const cursors = new Set();
  let cursor;
  let first;
  do {
    const result = await erpRequest({data:{action:'list',table:'Products',pageSize:100,...(cursor ? {cursor} : {})}});
    if (!result.ok) return result;
    first ??= result;
    for (const row of result.records) products.set(row.fields.ProductId, row);
    cursor = result.nextCursor;
    if (cursor && (cursors.has(cursor) || cursors.size >= 20)) {
      return {ok:false,error:{code:'CATALOG_PAGING',message:'טעינת הקטלוג לא הושלמה. נסו לרענן את העמוד.'}};
    }
    cursors.add(cursor);
  } while (cursor);
  return {...first,records:[...products.values()],nextCursor:null};
}
