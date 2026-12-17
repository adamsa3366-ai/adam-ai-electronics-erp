import { Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, Check, FileText, Package, Truck } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { money, displayDate, STATUSES, safeDocumentUrl } from '@/lib/erp-model';
import { productImage } from '@/lib/store-cart.mjs';
import { productName } from '@/lib/store-content.mjs';
import { orderLines } from '@/lib/store-order.mjs';
import { getStoreRecord } from '@/lib/store-catalog';
import galleries from '@/data/product-galleries.json';
import './order-summary.css';
import { PersonalInvoice, PersonalLink } from './PersonalOrder';

function Invoice({order}) {
  const invoice=useQuery({
    queryKey:['order-document',order.OrderId,order.InvoiceId],
    enabled:!!order.InvoiceId,
    queryFn:async()=>{
      const response=await getStoreRecord('Invoices',order.InvoiceId);
      const fields=response.data?.fields;
      if(!response.ok || fields?.OrderId!==order.OrderId) return null;
      return {number:fields.InvoiceNumber,url:safeDocumentUrl(fields.PdfUrl),status:fields.Status};
    },
    refetchInterval:query=>query.state.data && ['new','queued','generating'].includes(query.state.data.status) && query.state.dataUpdateCount<6 ? 15000 : false,
    retry:false
  });
  const doc=invoice.data;
  if (!order.InvoiceId) return null;
  if (doc?.url && ['issued','paid'].includes(doc.status)) {
    return <a className="aai-cta aai-cta-solid" href={doc.url} target="_blank" rel="noopener noreferrer">
      <FileText size={18}/>צפייה בחשבונית{order.PaymentStatus==='simulated_paid'||order.Status==='paid'?' מס/קבלה':''} {doc.number}
    </a>;
  }
  if(invoice.isPending) return <p role="status">בודקים אם החשבונית זמינה…</p>;
  return <button className="aai-cta" disabled={invoice.isFetching} onClick={()=>invoice.refetch()}>
    {invoice.isFetching?'בודקים…':'בדיקת זמינות החשבונית'}
  </button>;
}

function Item({line}) {
  const id=line.ProductId;
  const linked=/^BUG-\d{4,12}$/.test(id) && !line.IsSynthetic;
  const image=linked && productImage(galleries[id]?.photos?.[0]);
  const name=productName(line.Name);
  const content=<>
    <span className="purchase-photo">{image?<Image src={image} alt="" fittingType="fit"/>:<Package aria-hidden="true"/>}</span>
    <span className="purchase-description">
      <strong dir="auto">{name}</strong>
      {line.SKU && <small>מק״ט <bdi>{line.SKU}</bdi></small>}
      {linked && <span className="purchase-view">צפייה במוצר <ArrowLeft size={15}/></span>}
    </span>
  </>;
  return <li>
    {linked?<Link className="purchase-product" to="/store/product/$productId" params={{productId:id}}>{content}</Link>
      :<div className="purchase-product">{content}</div>}
    <div className="purchase-row"><span>כמות {line.Quantity} · <bdi>{money(line.UnitPriceAgorot/100)}</bdi> ליחידה</span>
      <strong><bdi>{money(line.lineAgorot/100)}</bdi></strong></div>
  </li>;
}

export default function OrderSummary({order,access,personal=false}){
  const lines=orderLines(order);
  const accepted=['paid','validated','ready_for_pickup','shipped','delivered'].includes(order.Status);
  const date=displayDate(order.Created);
  const time=date==='—'?'':new Intl.DateTimeFormat('he-IL',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jerusalem'}).format(new Date(order.Created));
  return <div className="aai-container aai-page purchase">
    <nav className="aai-breadcrumb" aria-label="מיקום בעמוד"><Link to="/store">החנות</Link><span aria-hidden="true">/</span><span aria-current="page">פרטי ההזמנה</span></nav>
    <header className="purchase-heading">
      <div className="purchase-icon">{accepted?<Check size={27} aria-hidden="true"/>:<Package size={25} aria-hidden="true"/>}</div>
      <div><h1>{accepted?'ההזמנה התקבלה':'פרטי ההזמנה'}</h1>
        <p>מספר הזמנה <strong><bdi>{order.OrderNumber || order.OrderId}</bdi></strong></p>
        {time && <time dateTime={order.Created}>{date} · {time}</time>}
      </div>
    </header>
    <div className="purchase-grid">
      <section className="purchase-panel">
        <h2>פריטי ההזמנה</h2>
        {lines.length?<ul>{lines.map((line,i)=><Item key={i} line={line}/>)}</ul>
          :<p role="alert">פירוט הפריטים אינו זמין כרגע. ניתן לבדוק את אישור ההזמנה במייל.</p>}
      </section>
      <aside className="purchase-panel purchase-totals">
        <h2>סיכום הרכישה</h2>
        {order.Amount!=null && <div className="purchase-row"><span>לפני מע״מ</span><bdi>{money(order.Amount)}</bdi></div>}
        {order.VatAmount!=null && <div className="purchase-row"><span>מע״מ</span><bdi>{money(order.VatAmount)}</bdi></div>}
        <div className="purchase-row purchase-total"><span>סה״כ כולל מע״מ</span><bdi>{order.Total!=null?money(order.Total):'—'}</bdi></div>
        {order.PaymentMode==='demo'?<small>הזמנת בדיקה · ללא חיוב בפועל</small>:<small>{STATUSES[order.Status]}</small>}
        {personal?<PersonalInvoice order={order} id={order.OrderId} access={access}/>:<Invoice order={order}/>}
        {access && <PersonalLink id={order.OrderId} access={access}/>}
        {order.ConfirmationEmailStatus==='sent' && <p>אישור ההזמנה נשלח למייל.</p>}
      </aside>
      <section className="purchase-panel purchase-shipping">
        <h2><Truck size={20}/> {order.OrderId?.startsWith('ORDER-GUEST-')?'איסוף עצמי בחנות':'פרטי משלוח'}</h2>
        {order.OrderNumber && <p>לבירור מצב ההזמנה שלחו את מספר ההזמנה <bdi>{order.OrderNumber}</bdi> ל<a href="https://t.me/customerservicelectronics_bot" target="_blank" rel="noreferrer" style={{textDecoration:'underline'}}>שירות הלקוחות בטלגרם</a>.</p>}
        {order.TrackingNumber && !order.OrderId?.startsWith('ORDER-GUEST-') && <p>מספר מעקב <bdi>{order.TrackingNumber}</bdi></p>}
        {order.ShippingAddress && <details><summary>פרטי הנמען וכתובת המשלוח</summary>
          <p>{order.PayerName}</p><p>{order.ShippingAddress}</p></details>}
        {!order.TrackingNumber && !order.ShippingAddress && <p>טרם התקבלו פרטי משלוח.</p>}
      </section>
    </div>
    <Link className="purchase-back" to="/store">חזרה לחנות <ArrowLeft size={16}/></Link>
  </div>;
}
