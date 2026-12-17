import { TABLES, israelDate } from './erp-model.js';

// Pure read-only snapshot adapter. This is not a second business database.
export function previewQuery(data, request, now) {
  const rows = table => (data[table]??[]).map((fields,index)=>({id:`preview-${table}-${index}`,fields}));
  if (request.action==='list') {
    const definition=TABLES[request.table];
    const filtered=rows(request.table).filter(r=>(!request.status || r.fields.Status===request.status) && (!request.search || [r.fields[definition.id],...definition.columns.map(k=>r.fields[k])].join(' ').toLocaleLowerCase('he-IL').includes(request.search.toLocaleLowerCase('he-IL'))));
    const offset=request.cursor?Number(request.cursor.replace('preview:','')):0;
    if (!Number.isSafeInteger(offset) || offset<0 || (request.cursor && !/^preview:\d+$/.test(request.cursor))) return {ok:false,error:{code:'BAD_CURSOR',message:'סמן העמוד אינו תקין'}};
    const end=offset+(request.pageSize ?? 25);
    return {ok:true,records:filtered.slice(offset,end),nextCursor:end<filtered.length?`preview:${end}`:null,total:filtered.length};
  }
  if (request.action==='get') {
    const definition=TABLES[request.table];const record=rows(request.table).find(r=>r.fields[definition.id]===request.id);
    return record?{ok:true,data:record}:{ok:false,error:{code:'NOT_FOUND',message:'הרשומה לא נמצאה'}};
  }
  if (request.action==='dashboard') {
    const today=israelDate(now);const start=request.periodStart ?? today.slice(0,7)+'-01';const end=request.periodEnd ?? today;
    const cents = value => Math.round(Number(value ?? 0)*100);
    const invoices=data.Invoices; const valid=invoices.filter(i=>Number.isFinite(Number(i.Total)) && Number(i.Total)>=0);
    const period=valid.filter(i=>i.IssueDate>=start && i.IssueDate<=end);
    const statuses={};data.Leads.forEach(l=>{statuses[l.Status]=(statuses[l.Status]??0)+1;});
    return {ok:true,data:{periodStart:start,periodEnd:end,paidAgorot:period.filter(i=>i.Status==='paid').reduce((s,i)=>s+cents(i.Total),0),openAgorot:valid.filter(i=>i.Status==='issued').reduce((s,i)=>s+cents(i.Total),0),draftCount:invoices.filter(i=>i.Status==='new').length,queuedCount:invoices.filter(i=>i.Status==='queued').length,customerCount:data.Customers.length,productCount:data.Products.length,leadsByStatus:statuses,todayTasks:rows('Tasks').filter(r=>r.fields.DueDate===today && !['done','cancelled'].includes(r.fields.Status)),overdueTasks:rows('Tasks').filter(r=>r.fields.DueDate<today && !['done','cancelled'].includes(r.fields.Status)),invalidInvoiceCount:invoices.length-valid.length}};
  }
  return {ok:false,error:{code:'PREVIEW_READ_ONLY',message:'מצב תצוגה: הפעולה לא נשמרה ולא נשלחה. שמירה תתאפשר לאחר חיבור השירות.'}};
}
