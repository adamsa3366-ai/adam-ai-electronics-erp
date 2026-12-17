import { Link, Outlet, useLocation } from '@tanstack/react-router';
import { useState } from 'react';
import { LayoutDashboard, Users, ContactRound, Package, ShoppingBag, FileText, ListChecks, MessagesSquare, Menu, X, LogOut } from 'lucide-react';
import { useAuth } from '@/lib/AuthContext';
import Brand from '@/components/retail/Brand';
import CartProvider from '@/components/retail/CartProvider';
import RetailLayout from '@/components/retail/RetailLayout';

const items=[['/dashboard','סקירה כללית',LayoutDashboard],['/customers','לקוחות',Users],['/leads','לידים',ContactRound],['/orders','הזמנות',ShoppingBag],['/shipments','משלוחים',Package],['/invoices','חשבוניות',FileText],['/products','קטלוג מוצרים',Package],['/tasks','משימות',ListChecks],['/assistant','עוזר החנות',MessagesSquare]];
export default function ErpLayout(){
  const pathname=useLocation({select:location=>location.pathname});
  const retail=pathname==='/' || pathname==='/store' || pathname.startsWith('/store/');
  return <CartProvider>{retail ? <RetailLayout/> : <AdminLayout/>}</CartProvider>;
}

function AdminLayout(){
  const [open,setOpen]=useState(false);const {user,logout}=useAuth();
  return <div className="erp-app" dir="rtl">
    <button className="mobile-menu erp-button" aria-label="פתיחת תפריט" onClick={()=>setOpen(true)}><Menu size={21}/></button>
    {open && <button className="nav-overlay" aria-label="סגירת תפריט" onClick={()=>setOpen(false)}/>}
    <aside className={'erp-sidebar '+(open?'is-open':'')}>
      <Brand to="/dashboard" reverse stacked/>
      <div className="workspace-name">מערכת ניהול</div>
      <nav aria-label="תפריט ראשי">{items.map(([to,label,Icon])=><Link key={to} to={to} activeOptions={{exact:to==='/dashboard',includeSearch:false}} activeProps={{className:'selected','aria-current':'page'}} onClick={()=>setOpen(false)}><Icon size={19}/><span>{label}</span></Link>)}
        <Link to="/store"><ShoppingBag size={19}/><span>מעבר לחנות</span></Link>
      </nav>
      <div className="sidebar-bottom"><div className="owner-avatar">א</div><div><strong>{user?"חשבון מחובר":"כניסת אורח"}</strong><small>סביבת פרויקט</small></div>{user&&<button aria-label="יציאה מהמערכת" onClick={()=>logout()}><LogOut size={18}/></button>}</div>
      {open && <button className="mobile-close" aria-label="סגירת תפריט" onClick={()=>setOpen(false)}><X/></button>}
    </aside>
    <div className="erp-workspace"><header className="erp-topbar"><span>מרחב העבודה / Adam AI Electronics</span><Link to="/invoice-preview" className="topbar-link"><FileText size={16}/> תצוגת מסמך</Link></header><main className="erp-main"><Outlet/></main><footer className="erp-footer">Adam AI Electronics · מערכת ניהול פנימית · פרויקט גמר</footer></div>
  </div>;
}
