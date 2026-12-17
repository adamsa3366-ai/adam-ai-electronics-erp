import { createFileRoute, notFound, useLoaderData } from '@tanstack/react-router';
import CollectionPage from '@/components/retail/CollectionPage';
import { catalogRecords, categoryBySlug } from '@/lib/store-content.mjs';

export const Route = createFileRoute('/_authed/store/category/$slug')({
  beforeLoad:({params})=>{if (!categoryBySlug(params.slug)) throw notFound();},
  head:({params})=>({meta:[{title:`${categoryBySlug(params.slug)?.name ?? 'קטגוריה'} | Adam AI Electronics`}]}),
  component:Page,
});

function Page() {
  const {slug} = Route.useParams();
  const result = useLoaderData({from:'/_authed/store'});
  return <CollectionPage key={slug} category={categoryBySlug(slug)} result={result} records={catalogRecords(result)}/>;
}
