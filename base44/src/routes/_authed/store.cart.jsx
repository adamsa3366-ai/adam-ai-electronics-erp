import { useQuery } from '@tanstack/react-query';
import { useCart } from '@/components/retail/cart-context';
import { preview,loadStoreCatalog, getStoreRecord } from '@/lib/store-catalog';
import { loadQuote } from '@/lib/store-order.mjs';
import OrderSummary from '@/components/retail/OrderSummary';
import { createFileRoute,redirect } from '@tanstack/react-router';
import CartPage from '@/components/retail/CartPage';
import { catalogRecords } from '@/lib/store-content.mjs';
import { salesCheckoutSelection } from '@/lib/store-cart.mjs';

export const Route = createFileRoute('/_authed/store/cart')({
  head:()=>({meta:[{title:'סל הקניות | Adam AI Electronics'}]}),
  validateSearch: search => Object.fromEntries(['product', 'quantity', 'quote'].filter(key => key in search).map(key => [key, search[key]])),
  loaderDeps:({search})=>search,
  loader:({deps,context})=>{
    const selection=salesCheckoutSelection(deps);
    if (selection?.orderKey && context.user.id==='guest'){
      let saved;
      try{saved=JSON.parse(sessionStorage.getItem('guest-order:'+selection.orderKey));}catch{/* storage unavailable */}
      if(saved?.id && saved?.access)throw redirect({to:'/store/order/$orderId',params:{orderId:saved.id},hash:'access='+saved.access,replace:true});

    }
    return null;
  },
  component:Page,
});

function Page() {
  const selection = salesCheckoutSelection(Route.useSearch());
  const context=Route.useRouteContext();
  const cart=useCart();
  const ids=Object.keys(selection?.quantities??cart.quantities).sort();
  const {data:result}=useQuery({
    queryKey:['store-basket',context.user.id,selection?.orderKey,selection?.invalid,ids],
    queryFn:async()=>{
      if(selection && (selection.invalid || context.user.id!=='guest')) return loadQuote(selection,context.user.id,getStoreRecord);
      if(!ids.length)return {ok:true,records:[]};
      if(ids.length>3)return loadStoreCatalog({context});
      const rows=await Promise.all(ids.map(id=>getStoreRecord('Products',id)));
      return rows.find(r=>!r.ok)??{...rows[0],records:rows.map(r=>r.data)};
    },placeholderData:preview,retry:false,refetchOnWindowFocus:false,gcTime:0,
  });
  if(!result)return <p className="aai-container aai-page" role="alert">טעינת הסל נכשלה. נסו לרענן.</p>;
  if (result.order) return <OrderSummary order={result.order} key={result.order.OrderId}/>;
  const key = selection?.orderKey ? `${selection.orderKey}-${JSON.stringify(selection.quantities)}` : 'store-cart';
  return <CartPage key={key} records={catalogRecords(result)} result={result} selection={selection}/>;
}
