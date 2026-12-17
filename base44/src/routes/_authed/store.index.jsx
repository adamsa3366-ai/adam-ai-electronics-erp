import { createFileRoute, useLoaderData } from '@tanstack/react-router';
import CollectionPage from '@/components/retail/CollectionPage';
import { catalogRecords } from '@/lib/store-content.mjs';

export const Route = createFileRoute('/_authed/store/')({component:Page});

function Page() {
  const result = useLoaderData({from:'/_authed/store'});
  return <CollectionPage result={result} records={catalogRecords(result)}/>;
}
