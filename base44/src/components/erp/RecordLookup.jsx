import { useEffect, useRef, useState } from 'react';
import { useServerFn } from '@tanstack/react-start';
import { erpRequest } from '@/lib/server-fns';
import { money, STATUSES } from '@/lib/erp-model';

const idField={Customers:'CustomerId',Products:'ProductId',Orders:'OrderId'};
export default function RecordLookup({table,label,value,onChange,required=false}) {
  const request=useServerFn(erpRequest);
  const [query,setQuery]=useState('');const [rows,setRows]=useState([]);
  const [busy,setBusy]=useState(false);const [error,setError]=useState('');
  const generation=useRef(0);
  async function search(text) {
    const current=++generation.current;setBusy(true);setError('');
    try {
      const response=await request({data:{action:'list',table,pageSize:table==='Products'?10:50,search:text,status:''}});
      if(current!==generation.current)return;
      if(!response.ok){setError(response.error.message);return;}
      setRows(response.records);
    }catch{if(current===generation.current)setError('החיפוש לא הושלם. אפשר לנסות שוב.');}
    finally{if(current===generation.current)setBusy(false);}
  }
  useEffect(()=>{search('');return()=>{generation.current+=1;};},[table]); // eslint-disable-line react-hooks/exhaustive-deps
  const key=idField[table];
  return <div className="record-lookup">
    <div className="lookup-search"><input aria-label={'חיפוש '+label} value={query} maxLength={120} placeholder="שם, אימייל או מזהה…" onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();search(query);}}}/><button type="button" className="erp-button" disabled={busy} onClick={()=>search(query)}>{busy?'מחפש…':'חיפוש'}</button></div>
    <select aria-label={'בחירת '+label} required={required} value={value??''} onChange={e=>onChange(e.target.value)} disabled={busy}>
      <option value="">{busy?'טוען אפשרויות…':'בחירת '+label}</option>
      {value&&!rows.some(r=>r.fields[key]===value)&&<option value={value}>{value}</option>}
      {rows.map(row=>{const f=row.fields;return <option key={row.id} value={f[key]} disabled={table==='Products'&&Number(f.StockQuantity)<=0}>{table==='Products'?`${f.Name} · ${money(f.Price)} · ${f.StockQuantity??0} במלאי`:table==='Orders'?`${f.OrderId} · ${money(f.Total)} · ${STATUSES[f.Status]??f.Status}`:`${f.Name} · ${f.Email??f.CustomerId}`}</option>;})}
    </select>
    <small className="form-note">עד {table==='Products'?10:50} תוצאות. לחיפוש נוסף הזן שם או מזהה ולחץ חיפוש.</small>
    {error&&<span className="inline-error" role="alert">{error}</span>}
  </div>;
}
