import { createFileRoute } from '@tanstack/react-router';
import { loadStoreCatalog } from '@/lib/store-catalog';
import HomePage from '@/components/retail/HomePage';

export const Route = createFileRoute('/_authed/')({
  head:()=>({meta:[{title:'Adam AI Electronics | חנות אלקטרוניקה'}]}),
  loader:loadStoreCatalog,
  component:Page,
});

function Page() {return <HomePage result={Route.useLoaderData()}/>;}
