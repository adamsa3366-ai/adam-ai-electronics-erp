import { Link } from '@tanstack/react-router';
import { ArrowUpLeft, Banknote, FileText, Users, Package, CircleAlert, CalendarDays, ListChecks } from 'lucide-react';
import { money, displayDate, STATUSES } from '@/lib/erp-model';
import { SourceBanner, RequestError, PageHeading, StatusBadge } from './ErpShared';
export default function DashboardPage({result}) {
  const d=result.data;if(!result.ok) return <RequestError result={result}/>;
  const metrics=[['הכנסות ששולמו החודש',money(d.paidAgorot/100),Banknote,'לפי מסמכים שמסומנים כשולמו'],['חשבוניות פתוחות',money(d.openAgorot/100),FileText,'הופקו וטרם סומנו כשולמו'],['לקוחות במערכת',d.customerCount,Users,'רשומות לקוח'],['מוצרים בקטלוג',d.productCount,Package,'פריטים בקטלוג העסק']];
  const leads=Object.entries(d.leadsByStatus);const totalLeads=leads.reduce((s,[,v])=>s+v,0);
  return <><PageHeading title="תמונה ברורה של העסק" eyebrow="סקירה כללית" description={`הנתונים לתקופה ${displayDate(d.periodStart)}–${displayDate(d.periodEnd)}`}><Link className="erp-button primary" to="/orders">ניהול הזמנות <ArrowUpLeft size={17}/></Link></PageHeading><SourceBanner result={result}/>
    {d.demoPaidAgorot>0&&<p className="source-banner">עסקאות דמו ששולמו בסימולציה: {money(d.demoPaidAgorot/100)} · הכנסות אמיתיות מוצגות בנפרד במדדים.</p>}
    <section className="metric-strip" aria-label="מדדי העסק">{metrics.map(([label,value,Icon,note])=><article key={label}><div className="metric-label"><Icon size={18}/>{label}</div><strong dir="auto">{value}</strong><small>{note}</small></article>)}</section>
    <div className="dashboard-grid"><section className="erp-panel work-panel"><div className="panel-heading"><div><h2>על שולחן העבודה</h2><p>מה מצריך את תשומת הלב שלך</p></div><ListChecks size={22}/></div>
      <Link className="work-row" to="/invoices"><span className="work-icon"><FileText size={20}/></span><div><strong>{d.draftCount} חשבוניות חדשות</strong><small>טיוטות שטרם הופקו — אינן הכנסה</small></div><ArrowUpLeft size={18}/></Link>
      <Link className="work-row" to="/invoices"><span className="work-icon"><CalendarDays size={20}/></span><div><strong>{d.queuedCount} מסמכים בתור</strong><small>ממתינים להפקת מסמך</small></div><ArrowUpLeft size={18}/></Link>
      <Link className="work-row" to="/tasks"><span className="work-icon amber"><CircleAlert size={20}/></span><div><strong>{d.overdueTasks.length} משימות באיחור</strong><small>בדיקת תאריך יעד ומצב המשימה</small></div><ArrowUpLeft size={18}/></Link>
      {!!d.invalidInvoiceCount&&<p role="alert" className="inline-error">הסיכום חלקי: {d.invalidInvoiceCount} מסמכים עם סכומים לא תקינים.</p>}
    </section><section className="erp-panel"><div className="panel-heading"><div><h2>תמונת הלידים</h2><p>{totalLeads} לידים לפי מצב הטיפול</p></div><Link to="/leads" className="text-link">לכל הלידים <ArrowUpLeft size={15}/></Link></div><div className="lead-bars">{leads.length?leads.map(([status,count])=><div key={status}><div><StatusBadge value={status}/><strong>{count}</strong></div><progress value={count} max={Math.max(totalLeads,1)} aria-label={STATUSES[status]??status}/></div>):<p className="empty-state">עדיין אין לידים. אפשר להוסיף ליד במסך הלידים.</p>}</div></section></div>
    <section className="erp-panel today-panel"><div className="panel-heading"><div><h2>המשימות להיום</h2><p>רק משימות פתוחות עם תאריך יעד להיום</p></div><Link to="/tasks" className="text-link">כל המשימות <ArrowUpLeft size={15}/></Link></div>{d.todayTasks.length?d.todayTasks.map(r=><Link to="/tasks" className="task-row" key={r.id}><span className="task-check"/><strong>{r.fields.Title}</strong><StatusBadge value={r.fields.Status}/></Link>):<div className="empty-state"><ListChecks size={26}/><strong>אין משימות פתוחות להיום</strong><p>אפשר לתכנן את המשימה הבאה במסך המשימות.</p></div>}</section>
  </>;
}
