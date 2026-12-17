import { preview,getStoreRecord } from '@/lib/store-catalog';
import { useQuery } from '@tanstack/react-query';
import { createFileRoute, Link } from '@tanstack/react-router';
import { RequestError } from '@/components/erp/ErpShared';
import ProductPage from '@/components/retail/ProductPage';
import { catalogRecords } from '@/lib/store-content.mjs';

export const Route = createFileRoute('/_authed/store/product/$productId')({
  head:({params})=>({meta:[{title:`${params.productId} | Adam AI Electronics`}]}),
  component:Page,
});

function Page() {
  const {productId} = Route.useParams();
  const context=Route.useRouteContext();
  const initial=preview.records.find(r=>r.fields.ProductId===productId);
  const {data:result,error}=useQuery({
    queryKey:['store-item',context.user.id,productId],
    queryFn:async()=>{
      if (!/^BUG-\d{4,12}$/.test(productId)) return {ok:true,records:[]};
      const response=await getStoreRecord('Products',productId);
      return response.ok ? {...response,records:[response.data]} : response;
    },placeholderData:initial?{...preview,records:[initial]}:undefined,retry:false
  });
  const related=context.queryClient.getQueryData(['store-catalog',context.user.id])??preview;
  if(!result)return <p role="status" className="aai-container aai-page">{error?'טעינת המוצר נכשלה. נסו לרענן.':'בודקים את פרטי המוצר…'}</p>;
  if (!result.ok) return <div className="aai-container aai-page"><RequestError result={result}/></div>;
  const records = catalogRecords(result);
  const product = records.find(({fields})=>fields.ProductId===productId)?.fields;
  return product ? <ProductPage key={productId} product={product} records={related?.ok?catalogRecords(related):records} result={result}/>
    : <div className="aai-container aai-page aai-empty"><h1>המוצר אינו מופיע בקטלוג</h1><Link className="aai-cta aai-cta-solid" to="/store">חזרה לחנות</Link></div>;
}
