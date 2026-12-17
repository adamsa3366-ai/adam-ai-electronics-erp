import {useState} from 'react';
import {useQuery} from '@tanstack/react-query';
import {FileText,Link2,Printer} from 'lucide-react';
import {privateOrder} from '@/lib/server-fns';
import {money,displayDate} from '@/lib/erp-model';
import {orderLines} from '@/lib/store-order.mjs';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';

export function PersonalLink({id,access}){
  const [copied,setCopied]=useState(false);
  const [manual,setManual]=useState('');
  async function copy(){
    const url=window.location.origin+'/store/order/'+encodeURIComponent(id)+'#access='+access;
    try{await navigator.clipboard.writeText(url);setCopied(true);}
    catch{setManual(url);}
  }
  return <div className="personal-link">
    <button className="aai-cta" onClick={copy}><Link2 size={17}/>{copied?'הקישור הועתק':'העתקת קישור אישי להזמנה'}</button>
    {manual&&<input aria-label="קישור אישי" dir="ltr" readOnly value={manual} onFocus={event=>event.target.select()}/>}
    <small>שמרו את הקישור למשך 30 יום ממועד יצירתו. כל מי שמחזיק בו יכול לצפות בהזמנה ובחשבונית.</small>
  </div>;
}

export function PersonalInvoice({id,access,order}){
  const [open,setOpen]=useState(false);
  const query=useQuery({
    queryKey:['personal-invoice',id,access],
    queryFn:()=>privateOrder({data:{id,access,invoice:true}}),
    refetchInterval:q=>q.state.data?.ok && !q.state.data.invoice && q.state.dataUpdateCount<8 ? 20000 : false,
    retry:false,gcTime:0
  });
  const doc=query.data?.invoice;
  const title=(order.Status==='paid'||['paid','simulated_paid'].includes(order.PaymentStatus))?'חשבונית מס/קבלה':'חשבונית';
  if(!doc)return <div className="personal-link"><p role="status">{query.isFetching?'בודקים אם החשבונית מוכנה…':query.data?.ok?'החשבונית תופיע כאן בסיום ההפקה.':'לא ניתן להציג חשבונית כרגע.'}</p>
    <button type="button" className="aai-cta" onClick={()=>query.refetch()} disabled={query.isFetching}>רענון החשבונית</button></div>;
  return <>
    <button className="aai-cta aai-cta-solid" onClick={()=>setOpen(true)}><FileText size={18}/>צפייה ב{title} {doc.InvoiceNumber}</button>
    <Dialog open={open} onOpenChange={setOpen}><DialogContent dir="rtl" className="erp-dialog personal-paper">
      <DialogTitle>{title} {doc.InvoiceNumber}</DialogTitle>
      <DialogDescription>Adam AI Electronics · {displayDate(doc.IssueDate)} · מסמך לימודי ללא חיוב</DialogDescription>
      <div className="purchase-row"><strong>מספר הזמנה</strong><bdi>{order.OrderNumber}</bdi></div>
      {orderLines(doc).map((line,i)=><div key={i}><strong>{line.Name}</strong><div className="purchase-row"><span>{line.Quantity} × {money(line.UnitPriceAgorot/100)}</span><bdi>{money(line.lineAgorot/100)}</bdi></div></div>)}
      <div className="purchase-row">לפני מע״מ <bdi>{money(doc.Amount)}</bdi></div>
      <div className="purchase-row">מע״מ <bdi>{money(doc.VatAmount)}</bdi></div>
      <div className="purchase-row purchase-total">סה״כ כולל מע״מ <bdi>{money(doc.Total)}</bdi></div>
      <button className="aai-cta aai-cta-solid" onClick={()=>window.print()}><Printer size={16}/>הדפסה או שמירה כ־PDF</button>
    </DialogContent></Dialog>
  </>;
}
