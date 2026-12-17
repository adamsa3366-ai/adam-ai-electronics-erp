import { Link, Outlet } from '@tanstack/react-router';
import { LayoutDashboard, ShoppingBag } from 'lucide-react';
import Brand from './Brand';
import { useCart } from './cart-context';

export default function RetailLayout() {
  const {count} = useCart();
  return <div className="aai-retail" dir="rtl">
    <a className="aai-skip" href="#retail-main">לתוכן העמוד</a>
    <header className="aai-retail-header">
      <div className="aai-container aai-head">
        <Brand />
        <nav aria-label="ניווט בחנות" className="aai-navigation">
          <Link to="/" activeOptions={{exact:true}} activeProps={{'aria-current':'page'}}>בית</Link>
          <Link to="/store" activeOptions={{includeSearch:false}} activeProps={{'aria-current':'page'}}>החנות</Link>
        </nav>
        <div className="aai-head-actions">
          <Link to="/dashboard" className="aai-head-link" aria-label="ניהול"><LayoutDashboard size={18}/><span>ניהול</span></Link>
          <Link to="/store/cart" className="aai-head-link" aria-label={count===1?'סל קניות, פריט אחד':`סל קניות, ${count} פריטים`}>
            <ShoppingBag size={20}/><span>סל</span><b>{count}</b>
          </Link>
        </div>
      </div>
    </header>
    <main id="retail-main"><Outlet /></main>
    <footer className="aai-retail-footer">
      <div className="aai-container aai-foot">
        <Brand reverse />
        <p>חנות הדגמה ומערכת ניהול לפרויקט הגמר.</p>
        <Link to="/dashboard">כניסה לניהול</Link>
      </div>
    </footer>
  </div>;
}
