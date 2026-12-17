import { createFileRoute } from '@tanstack/react-router';
import { erpRequest } from '@/lib/server-fns';
import InvoicePreview from '@/components/erp/InvoicePreview';
export const Route=createFileRoute('/_authed/invoice-preview')({head:()=>({meta:[{title:'תצוגת חשבונית | Adam AI Electronics'}]}),validateSearch:search=>({id:typeof search.id==='string'&&/^[A-Za-z0-9_-]{1,100}$/.test(search.id)?search.id:undefined}),loaderDeps:({search})=>search,loader:({deps})=>deps.id?erpRequest({data:{action:'get',table:'Invoices',id:deps.id}}):null,component:Page});
function Page(){return <InvoicePreview result={Route.useLoaderData()}/>;}
