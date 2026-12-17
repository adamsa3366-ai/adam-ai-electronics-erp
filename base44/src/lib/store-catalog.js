import view from '@/data/store-public.json';

// Display only. No stock or checkout permissions are stored in the public preview.
export const preview={ok:true,mode:'loading',writesEnabled:false,records:view.map(fields=>({fields}))};

import { erpRequest } from './server-fns';

export function getStoreRecord(table,id) {
  return erpRequest({data:{action:'get',table,id}});
}

export function loadStoreCatalog({context}) {
  return context.queryClient.fetchQuery(catalogOptions(context));
}

export function catalogOptions(context){
  return {
    queryKey:['store-catalog',context.user.id],queryFn:readCatalog,
    staleTime:60000,retry:false,placeholderData:preview,
  };
}

async function readCatalog() {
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
