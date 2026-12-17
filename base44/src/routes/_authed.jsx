import { createFileRoute } from '@tanstack/react-router';
import { AuthGateError } from '@/components/auth/AuthGate';
import { authQuery } from '@/lib/AuthContext';
import ErpLayout from '@/components/erp/ErpLayout';
export const Route=createFileRoute('/_authed')({ssr:false,pendingMs:150,pendingComponent:Loading,beforeLoad:async(args)=>{const {user}=await args.context.queryClient.ensureQueryData(authQuery);return {user:user?.id==='REPLACE_BASE44_OWNER_ID'?user:{id:'guest'}};},errorComponent:AuthGateError,component:ErpLayout});

function Loading(){
  return <div role="status" aria-live="polite" dir="rtl"
    style={{minHeight:'65vh',display:'grid',placeContent:'center',textAlign:'center',fontFamily:'Heebo,Arial,sans-serif'}}>
    <strong dir="ltr" style={{color:'#0a3156',fontSize:23}}>Adam AI Electronics</strong>
    <p style={{marginTop:12,color:'#43576b'}}>טוענים את הנתונים העדכניים…</p>
    <progress aria-label="טעינת נתונים" style={{width:'100%',height:6,marginTop:16,accentColor:'#087e83'}}/>
  </div>;
}
