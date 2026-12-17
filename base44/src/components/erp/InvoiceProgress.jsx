import { useEffect, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { useRouter } from '@tanstack/react-router';
import { ExternalLink, RefreshCw, X } from 'lucide-react';
import { erpRequest } from '@/lib/server-fns';
import { safeDocumentUrl } from '@/lib/erp-model';

export default function InvoiceProgress({ invoiceId, onClose }) {
  const request=useServerFn(erpRequest);const router=useRouter();
  const [progress,setProgress]=useState({pending:true,message:'בודק את מצב החשבונית…'});const [retry,setRetry]=useState(0);
  useEffect(()=>{
    let cancelled=false;let timer;let attempts=0;const started=Date.now();
    async function check(){
      if(cancelled)return;
      if(attempts>=40 || Date.now()-started>=600000){setProgress({pending:false,message:'ההפקה עדיין בתהליך. אפשר לבדוק שוב או לרענן את רשימת החשבוניות.'});return;}
      attempts+=1;
      try{
        const response=await request({data:{action:'get',table:'Invoices',id:invoiceId}});
        if(cancelled)return;
        if(!response.ok || response.mode!=='live'){setProgress({pending:false,message:'לא ניתן לאמת כרגע את מצב החשבונית. לא נשלחה בקשת הפקה נוספת.'});return;}
        const fields=response.data.fields;const url=safeDocumentUrl(fields.PdfUrl);
        if(['issued','paid'].includes(fields.Status) && url){setProgress({pending:false,url,message:`מסמך ${fields.InvoiceNumber} מוכן ונשמר. סטטוס זה אינו אישור תשלום.`});await router.invalidate();return;}
        if(['error','void'].includes(fields.Status)){setProgress({pending:false,message:fields.Status==='error'?'ההפקה נעצרה. יש לפתוח את החשבונית ולבדוק לפני בקשת ניסיון חוזר.':'המסמך בוטל.'});await router.invalidate();return;}
        setProgress({pending:true,message:'החשבונית בתהליך אימות, הפקה ושליחה. המצב מתעדכן אוטומטית.'});
        timer=setTimeout(check,15000);
      }catch{if(!cancelled)setProgress({pending:false,message:'בדיקת המצב נכשלה. אפשר לבדוק שוב; פעולה זו אינה מפיקה או שולחת מסמך נוסף.'});}
    }
    check();return()=>{cancelled=true;clearTimeout(timer);};
  },[invoiceId,retry,request,router]);
  return <div className="source-banner" role="status" aria-live="polite"><div><strong>מעקב חשבונית</strong><p>{progress.message}</p>{progress.url&&<a className="text-link" href={progress.url} target="_blank" rel="noopener noreferrer">פתיחת המסמך <ExternalLink size={14}/></a>}</div><div className="form-actions">{!progress.pending&&<button className="erp-button" onClick={()=>{setProgress({pending:true,message:'בודק שוב…'});setRetry(v=>v+1);}}><RefreshCw size={15}/> בדיקת מצב</button>}<button className="icon-button" aria-label="סגירת מעקב החשבונית" onClick={onClose}><X size={16}/></button></div></div>;
}
