import { createFileRoute, Outlet } from '@tanstack/react-router';
import { loadStoreCatalog } from '@/lib/store-catalog';

export const Route = createFileRoute('/_authed/store')({
  head:()=>({meta:[{title:'החנות | Adam AI Electronics'}]}),
  loader:loadStoreCatalog,
  staleTime:30_000,
  component:Outlet,
});
