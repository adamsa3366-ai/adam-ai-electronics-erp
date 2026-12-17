import { createFileRoute, Outlet } from '@tanstack/react-router';

export const Route = createFileRoute('/_authed/store')({
  head:()=>({meta:[{title:'החנות | Adam AI Electronics'}]}),
  component:Outlet,
});
