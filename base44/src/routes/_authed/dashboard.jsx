import { createFileRoute } from '@tanstack/react-router';
import { erpRequest } from '@/lib/server-fns';
import DashboardPage from '@/components/erp/DashboardPage';

export const Route = createFileRoute('/_authed/dashboard')({
  head:()=>({meta:[{title:'סקירה כללית | Adam AI Electronics'}]}),
  loader:()=>erpRequest({data:{action:'dashboard'}}),
  component:Page,
});

function Page() {return <DashboardPage result={Route.useLoaderData()}/>;}
