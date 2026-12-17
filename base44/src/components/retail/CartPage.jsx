import { useState } from 'react';
import { Link, useNavigate, useRouteContext } from '@tanstack/react-router';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { money } from '@/lib/erp-model';
import { cartSummary, productImage } from '@/lib/store-cart.mjs';
import { productName } from '@/lib/store-content.mjs';
import { RequestError } from '@/components/erp/ErpShared';
import RecordLookup from '@/components/erp/RecordLookup';
import DemoCheckout from '@/components/erp/DemoCheckout';
import '@/components/erp/store.css';
import OrderSummary from './OrderSummary';
import { useCart } from './cart-context';

import GuestCheckout from './GuestCheckout';

export default function CartPage({records,result,selection}) {
  const navigate=useNavigate();
  const {queryClient,user}=useRouteContext({from:'/_authed'});
  const {quantities: cartQuantities,change,remove,clear} = useCart();
  const quantities = selection?.quantities ?? cartQuantities;
  const count = Object.values(quantities).reduce((sum, quantity) => sum + quantity, 0);
  const [customer,setCustomer] = useState(selection?.orderKey ? 'email-checkout' : '');
  const [checkoutOpen,setCheckoutOpen] = useState(false);
  const [completed,setCompleted] = useState(null);
  const guest=result.guest===true;
  function finishGuest(order,access){
    queryClient.setQueryData(['store-order',user.id,order.OrderId,access],{ok:true,personal:true,access,data:{fields:order}});
    setCompleted({...order,access});
    if(!selection) clear();
    queryClient.removeQueries({queryKey:['store-catalog',user.id]});
    void navigate({to:'/store/order/$orderId',params:{orderId:order.OrderId},hash:'access='+access,replace:true});
  }
  function finish(response) {
    const order=response.data.fields;
    setCompleted(order);
    if (!selection) clear();
    queryClient.removeQueries({queryKey:['store-catalog',user.id]});
    if (!order.OrderId) return;
    if (order.LineItemsJson) queryClient.setQueryData(['store-order',user.id,order.OrderId],response);
    void navigate({to:'/store/order/$orderId',params:{orderId:order.OrderId},replace:true});
  }
  if (completed) return <OrderSummary order={completed} access={completed.access} personal={!!completed.access}/>;
  if (!result.ok) return <div className="aai-container aai-page"><RequestError result={result}/></div>;
  if (selection?.invalid) return <div className="aai-container aai-page aai-empty"><h1>קישור הרכישה אינו תקין</h1><Link to="/store">לחנות</Link></div>;
  const byId = new Map(records.map(({fields})=>[fields.ProductId,fields]));
  const ids = Object.keys(quantities);
  let cart;
  let error;
  try { if(result.mode!=='loading') cart = cartSummary(records,quantities); }
  catch (problem) { error = problem.message; }
  const enableCheckout = !completed && result.mode==='live' && (guest || (result.writesEnabled!==false && !!customer)) && !!cart?.lines.length;
  return <div className="aai-container aai-page">
    <nav className="aai-breadcrumb" aria-label="מיקום בעמוד"><Link to="/store">החנות</Link><span aria-hidden="true">/</span><span aria-current="page">סל הקניות</span></nav>
    <header className="aai-collection-header"><h1>{selection ? 'סיכום הרכישה מהמייל' : 'סל הקניות'}</h1><p>{count===1?'פריט אחד':`${count} פריטים`}</p></header>
    {!count ? <div className="aai-empty"><ShoppingBag size={34}/><h2>הסל ריק</h2><Link className="aai-cta aai-cta-solid" to="/store">לחנות <ArrowLeft size={18}/></Link></div>
      : <div className="aai-cart-grid">
        <ul className="aai-cart-list">{ids.map(id=>{
          const item=byId.get(id);
          const quantity=quantities[id];
          const label=productName(item?.Name ?? id);
          return <li key={id} className="aai-cart-row">
            <div className="aai-cart-image">{item&&<Image src={productImage(item.ImagePath)} alt="" fittingType="fit"/>}</div>
            <div>{item?<Link className="aai-cart-product" to="/store/product/$productId" params={{productId:id}}><strong>{label}</strong></Link>:<strong>{label}</strong>}<p>{item ? money(item.Price) : 'המוצר אינו זמין כעת'}</p></div>
            {selection ? <span>כמות {quantity}</span> : <div className="aai-quantity">
              <button onClick={()=>item && change(item,-1)} disabled={!item || checkoutOpen} aria-label={`הפחתת כמות ${label}`}><Minus size={16}/></button>
              <output aria-label="כמות">{quantity}</output>
              <button onClick={()=>item && change(item,1)} disabled={!item || checkoutOpen || !item.InStock || quantity>=Number(item.StockQuantity)} aria-label={`הגדלת כמות ${label}`}><Plus size={16}/></button>
              <button onClick={()=>remove(id)} disabled={checkoutOpen} aria-label={`הסרת ${label}`}><Trash2 size={17}/></button>
            </div>}
          </li>;
        })}</ul>
        <aside className="aai-cart-summary">
          <h2>סיכום הזמנה</h2>
          {result.mode==='loading' && <p role="status">בודקים מחיר ומלאי…</p>}
          {error && <p className="inline-error" role="alert">{error}</p>}
          {cart && <p className="aai-cart-total"><span>סה״כ כולל מע״מ</span><strong>{money(cart.grossAgorot/100)}</strong></p>}
          {result.mode==='live' && !guest && !selection && <><p className="store-customer-label">לקוח קיים</p><RecordLookup table="Customers" label="לקוח" value={customer} onChange={setCustomer} required/></>}
          <button className="aai-cta aai-cta-solid" disabled={!enableCheckout} onClick={()=>setCheckoutOpen(true)}>מעבר לקופה <ArrowLeft size={18}/></button>
          <p>המחיר והמלאי ייבדקו שוב לפני אישור ההזמנה.</p>
        </aside>
      </div>}
    {cart && guest && <GuestCheckout open={checkoutOpen} onClose={()=>setCheckoutOpen(false)} cart={cart} quoteKey={selection?.orderKey} onSuccess={finishGuest}/>}
    {cart && !guest && <DemoCheckout open={checkoutOpen} onClose={()=>setCheckoutOpen(false)} customerId={customer} lines={cart.payloadLines}
      orderKey={selection?.orderKey} total={cart.grossAgorot/100} onComplete={finish}/>}
  </div>;
}
