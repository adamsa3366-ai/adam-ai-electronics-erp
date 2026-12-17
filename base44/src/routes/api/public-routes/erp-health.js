import { createFileRoute } from '@tanstack/react-router';
export const Route=createFileRoute('/api/public-routes/erp-health')({server:{handlers:{GET:()=>Response.json({ok:true},{headers:{'Cache-Control':'no-store'}})}}});
