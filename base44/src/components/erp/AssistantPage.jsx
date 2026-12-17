import {useRouteContext} from '@tanstack/react-router';
import { useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { Send, MessagesSquare, LoaderCircle } from 'lucide-react';
import { erpRequest } from '@/lib/server-fns';
import { PageHeading } from './ErpShared';
export default function AssistantPage(){const request=useServerFn(erpRequest);const [message,setMessage]=useState('');const [messages,setMessages]=useState([]);const [busy,setBusy]=useState(false);const [error,setError]=useState('');const session=useRef(null);
  async function send(e){e.preventDefault();const text=message.trim();if(!text||busy)return;setBusy(true);setError('');session.current??=crypto.randomUUID();try{const result=await request({data:{action:'chat',message:text,sessionId:session.current}});if(!result.ok){setError(result.error.message);return;}if(typeof result.reply!=='string'){setError('לא התקבלה תשובה תקינה.');return;}setMessages(s=>[...s,{role:'user',text},{role:'assistant',text:result.reply}]);setMessage('');}catch{setError('העוזר אינו זמין כרגע. אפשר לנסות שוב מאוחר יותר.');}finally{setBusy(false);}}
  const {user}=useRouteContext({from:'/_authed'});
  if(user.id==='guest')return <><PageHeading title="עוזר החנות" description="ייעוץ בבחירת מוצר, בירור מצב הזמנה ושאלות על שירות ואחריות."/>
    <section className="erp-panel"><h2>שירות לקוחות בטלגרם</h2>
      <p>אפשר לשאול על דגם או לשלוח את תשע הספרות של מספר ההזמנה לבירור מצבה. שמרו את הקישור האישי אצלכם.</p>
      <a className="erp-button primary" href="https://t.me/customerservicelectronics_bot" target="_blank" rel="noreferrer">פתיחת שיחה בטלגרם</a>
    </section></>;
  return <><PageHeading title="עוזר החנות" description="תשובות ממדיניות העסק ומקטלוג המוצרים. ללא ביצוע תשלומים או שינוי הזמנות."/><section className="erp-panel assistant-panel"><div className="chat-thread" aria-live="polite" aria-label="השיחה עם עוזר החנות">{!messages.length&&<div className="chat-welcome"><span className="assistant-symbol"><MessagesSquare size={30}/></span><h2>מה תרצה לבדוק?</h2><p>מדיניות החזרות, אחריות או מידע על מוצר מהקטלוג.</p><div className="chat-suggestions">{['מה מדיניות ההחזרות?','מה האחריות על מוצרים?','מה מחיר המחשב BUG-112710?'].map(s=><button key={s} onClick={()=>setMessage(s)}>{s}</button>)}</div></div>}{messages.map((m,index)=><div key={index} className={'chat-message '+m.role}><small>{m.role==='user'?'אתה':'עוזר החנות'}</small><p>{m.text}</p></div>)}{busy&&<div className="chat-loading"><LoaderCircle size={17} className="spinner"/> בודק במקורות החנות…</div>}</div>{error&&<p role="alert" className="inline-error">{error}</p>}<form className="chat-compose" onSubmit={send}><label className="sr-only" htmlFor="assistant-question">השאלה שלך</label><textarea id="assistant-question" maxLength={4000} rows={2} placeholder="כתוב שאלה על החנות או על מוצר…" value={message} onChange={e=>setMessage(e.target.value)}/><button className="erp-button primary" type="submit" disabled={busy||!message.trim()} aria-label="שליחת שאלה"><Send size={18}/></button></form><p className="chat-caption">עד 4,000 תווים. התשובה נשלפת דרך n8n ממקורות החנות; השיחה אינה מבצעת פעולות בעסק.</p></section></>;
}
