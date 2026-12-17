import {useRef,useState} from 'react';
import {useServerFn} from '@tanstack/react-start';
import {Dialog,DialogContent,DialogTitle,DialogDescription} from '@/components/ui/dialog';
import {guestCheckout} from '@/lib/server-fns';
import {money} from '@/lib/erp-model';

export default function GuestCheckout({open,onClose,cart,onSuccess,quoteKey}){
  const send=useServerFn(guestCheckout);
  const working=useRef(false);
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const attempt=useRef(null);
  async function submit(event){
    event.preventDefault();
    if(working.current)return;
    working.current=true;
    setBusy(true);setError('');
    try{
      if(!attempt.current){
        let nonce=crypto.randomUUID();
        try{
          const key='guest-attempt:'+JSON.stringify([quoteKey,cart.payloadLines]);
          nonce=sessionStorage.getItem(key)||nonce;
          sessionStorage.setItem(key,nonce);
          attempt.current={nonce,key};
        } catch {attempt.current={nonce};}
      }
      const result=await send({data:{nonce:attempt.current.nonce,lines:cart.payloadLines,consent:true}});
      if(!result.ok){setError(result.error.message);return;}
      const {order,access}=result;
      try{
        if(attempt.current.key)sessionStorage.removeItem(attempt.current.key);
        if(quoteKey)sessionStorage.setItem('guest-order:'+quoteKey,JSON.stringify({id:order.OrderId,access}));
      } catch { /* the personal URL also works without browser storage */ }
      onSuccess(order,access);
    } catch {setError('האישור מתעכב. נסו שוב מאותו חלון כדי לבדוק את ההזמנה בלי ליצור כפילות.');}
    finally{working.current=false;setBusy(false);}
  }
  return <Dialog open={open} onOpenChange={v=>{if(!v&&!busy)onClose();}}>
    <DialogContent className="erp-dialog demo-checkout" dir="rtl">
      <DialogTitle>אישור רכישה כאורח</DialogTitle>
      <DialogDescription>איסוף עצמי בחנות · אין צורך בהרשמה או בכרטיס אשראי.</DialogDescription>
      <form onSubmit={submit}>
        {cart.lines.map(line=><div className="purchase-row" key={line.ProductId}><span>{line.Quantity} × {line.product.Name}</span><bdi>{money(line.lineAgorot/100)}</bdi></div>)}
        <div className="store-total">סה״כ כולל מע״מ <bdi>{money(cart.grossAgorot/100)}</bdi></div>
        <p>בסיום תקבלו כאן קישור אישי להזמנה ולחשבונית. שמרו אותו במקום בטוח. לא יישלח מייל.</p>
        <label className="checkout-consent"><input type="checkbox" required disabled={busy}/> ברור לי שזוהי רכישת תרגול ללא חיוב או משלוח בפועל.</label>
        {error&&<p role="alert" className="inline-error">{error}</p>}
        <button className="erp-button primary store-checkout" disabled={busy}>{busy?'שומרים את ההזמנה…':error?'ניסיון חוזר':'אישור הזמנה'}</button>
      </form>
    </DialogContent>
  </Dialog>;
}
