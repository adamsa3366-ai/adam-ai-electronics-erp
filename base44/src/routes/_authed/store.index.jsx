import { useQuery } from '@tanstack/react-query';
import { catalogOptions } from '@/lib/store-catalog';
import { createFileRoute } from '@tanstack/react-router';
import CollectionPage from '@/components/retail/CollectionPage';
import { catalogRecords } from '@/lib/store-content.mjs';

export const Route = createFileRoute('/_authed/store/')({
  component:Page});

function Page() {
  const result = useQuery(catalogOptions(Route.useRouteContext())).data ?? {ok:false};
  return <CollectionPage result={result} records={catalogRecords(result)}/>;
}
