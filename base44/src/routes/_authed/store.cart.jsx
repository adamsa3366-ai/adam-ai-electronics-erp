import { createFileRoute, useLoaderData } from '@tanstack/react-router';
import CartPage from '@/components/retail/CartPage';
import { catalogRecords } from '@/lib/store-content.mjs';
import { salesCheckoutSelection } from '@/lib/store-cart.mjs';

export const Route = createFileRoute('/_authed/store/cart')({
  head:()=>({meta:[{title:'סל הקניות | Adam AI Electronics'}]}),
  validateSearch: search => Object.fromEntries(['product', 'quantity', 'quote'].filter(key => key in search).map(key => [key, search[key]])),
  component:Page,
});

function Page() {
  const result = useLoaderData({from:'/_authed/store'});
  const selection = salesCheckoutSelection(Route.useSearch());
  const key = selection?.orderKey ? `${selection.orderKey}-${JSON.stringify(selection.quantities)}` : 'store-cart';
  return <CartPage key={key} records={catalogRecords(result)} result={result} selection={selection}/>;
}
