import { createFileRoute, notFound, useLocation } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import OrderSummary from '@/components/retail/OrderSummary';
import { RequestError } from '@/components/erp/ErpShared';
import { privateOrder } from '@/lib/server-fns';

export const Route = createFileRoute('/_authed/store/order/$orderId')({
  head:()=>({meta:[{title:'פרטי ההזמנה | Adam AI Electronics'}]}),
  beforeLoad:({params})=>{if (!/^[A-Za-z0-9_-]{1,100}$/.test(params.orderId)) throw notFound();},
  component:Page,
});

function Page(){
  const {orderId}=Route.useParams();
  const hash=useLocation({select:location=>location.hash});
  const access=new URLSearchParams((hash||'').replace(/^#/, '')).get('access')||'';
  const context=Route.useRouteContext();
  const query=useQuery({
    queryKey:['store-order',context.user.id,orderId,access],
    queryFn:()=>privateOrder({data:{id:orderId,access}}),
    retry:false,gcTime:0,staleTime:10000
  });
  const result=query.data;
  if(query.isPending)return <div className="aai-container aai-page" role="status">טוענים את פרטי ההזמנה…</div>;
  if(!result?.ok)return <div className="aai-container aai-page"><RequestError result={result} retry={()=>query.refetch()}/></div>;
  return <OrderSummary key={orderId} order={result.data.fields} access={result.access} personal={result.personal}/>;
}
