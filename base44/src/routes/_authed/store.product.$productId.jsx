import { createFileRoute, Link, useLoaderData } from '@tanstack/react-router';
import { RequestError } from '@/components/erp/ErpShared';
import ProductPage from '@/components/retail/ProductPage';
import { catalogRecords } from '@/lib/store-content.mjs';

export const Route = createFileRoute('/_authed/store/product/$productId')({
  head:({params})=>({meta:[{title:`${params.productId} | Adam AI Electronics`}]}),
  component:Page,
});

function Page() {
  const {productId} = Route.useParams();
  const result = useLoaderData({from:'/_authed/store'});
  if (!result.ok) return <div className="aai-container aai-page"><RequestError result={result}/></div>;
  const records = catalogRecords(result);
  const product = records.find(({fields})=>fields.ProductId===productId)?.fields;
  return product ? <ProductPage key={productId} product={product} records={records} result={result}/>
    : <div className="aai-container aai-page aai-empty"><h1>המוצר אינו מופיע בקטלוג</h1><Link className="aai-cta aai-cta-solid" to="/store">חזרה לחנות</Link></div>;
}
