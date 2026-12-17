import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { catalogOptions } from '@/lib/store-catalog';
import HomePage from '@/components/retail/HomePage';

export const Route = createFileRoute('/_authed/')({
  head:()=>({meta:[{title:'Adam AI Electronics | חנות אלקטרוניקה'}]}),
  component:Page,
});

function Page() {
  const catalog=useQuery(catalogOptions(Route.useRouteContext()));
  return <HomePage result={catalog.data??{}}/>;
}
