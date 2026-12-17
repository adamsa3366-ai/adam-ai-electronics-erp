import { createFileRoute } from '@tanstack/react-router';
import { erpRequest } from '@/lib/server-fns';
import { TABLES } from '@/lib/erp-model';
import RecordsPage from '@/components/erp/RecordsPage';
export const Route=createFileRoute('/_authed/customers')({head:()=>({meta:[{title:TABLES.Customers.label+' | Adam AI Electronics'}]}),validateSearch:search=>({search:typeof search.search==='string'?search.search.slice(0,120):undefined,status:typeof search.status==='string'?search.status.slice(0,40):undefined,cursor:typeof search.cursor==='string'?search.cursor.slice(0,2000):undefined}),loaderDeps:({search})=>search,loader:({deps})=>erpRequest({data:{action:'list',table:'Customers',pageSize:25,search:deps.search??'',status:deps.status??'',cursor:deps.cursor}}),component:Page});
function Page(){return <RecordsPage table="Customers" result={Route.useLoaderData()} search={Route.useSearch()}/>;}
