import {useState} from 'react';
import {useServerFn} from '@tanstack/react-start';
import {erpRequest} from '@/lib/server-fns';
export default function InventoryEditor({row,onSaved,disabled}) {
  const request=useServerFn(erpRequest);
  const [quantity,setQuantity]=useState(String(row.fields.StockQuantity??0));
  const [busy,setBusy]=useState(false);const [notice,setNotice]=useState('');
  async function save(event){event.preventDefault();const amount=Number(quantity);if(quantity===''||!Number.isSafeInteger(amount)||amount<0||amount>1000000){setNotice('יש להזין כמות שלמה בין 0 למיליון.');return;}setBusy(true);setNotice('');try{const response=await request({data:{action:'update',table:'Products',id:row.fields.ProductId,expectedVersion:row.fields.Version,payload:{StockQuantity:amount}}});if(!response.ok){setNotice(response.error.message);return;}onSaved(response.data);}catch{setNotice('השמירה לא אושרה. יש לרענן ולבדוק את הכמות לפני ניסיון נוסף.');}finally{setBusy(false);}}
  return <form onSubmit={save} className="stock-editor"><label>כמות רשומה במלאי<input type="number" min="0" max="1000000" step="1" required value={quantity} onChange={e=>setQuantity(e.target.value)}/></label><p className="form-note">מלאי הפתיחה הוא נתון לפרויקט. יש לעדכן לפי ספירה לפני שימוש מסחרי.</p><button className="erp-button primary" disabled={busy||disabled}>{busy?'שומר…':'שמירת כמות'}</button>{notice&&<p role="alert" className="inline-error">{notice}</p>}</form>;
}
