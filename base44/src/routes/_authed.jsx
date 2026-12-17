import { createFileRoute } from '@tanstack/react-router';
import { AuthGateError, requireSignedIn } from '@/components/auth/AuthGate';
import ErpLayout from '@/components/erp/ErpLayout';
export const Route=createFileRoute('/_authed')({ssr:false,beforeLoad:async(args)=>{const context=await requireSignedIn(args);if(context.user.id!=='REPLACE_BASE44_OWNER_ID')throw new Error('הגישה למערכת מותרת לבעלים בלבד');return context;},errorComponent:AuthGateError,component:ErpLayout});
