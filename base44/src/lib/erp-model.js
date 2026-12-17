export const TABLES = {
  Customers: { label: 'לקוחות', singular: 'לקוח', route: '/customers', id: 'CustomerId', columns: ['Name','Email','Company','Status'], fields: ['Name','Email','Phone','Company','Address'] },
  Leads: { label: 'לידים', singular: 'ליד', route: '/leads', id: 'LeadId', columns: ['Name','Email','Company','Status'], fields: ['Name','Email','Company','Notes','DoNotContact'] },
  Products: { label: 'מוצרים', singular: 'מוצר', route: '/products', id: 'ProductId', columns: ['Name','ImagePath','SKU','Category','Price','PriceDate','DataOrigin','StockQuantity'], fields: [] },
  Shipments: {label:'משלוחי דמו',singular:'משלוח דמו',route:'/shipments',id:'ShipmentId',columns:['TrackingNumber','OrderId','RecipientName','Status','Carrier'],fields:[]},
  Orders: { label: 'הזמנות', singular: 'הזמנה', route: '/orders', id: 'OrderId', columns: ['OrderNumber','OrderId','PayerName','Total','Status','PaymentStatus','TrackingNumber','ConfirmationEmailStatus'], fields: ['CustomerId','Notes'] },
  Invoices: { label: 'חשבוניות', singular: 'חשבונית', route: '/invoices', id: 'InvoiceId', columns: ['InvoiceNumber','CustomerNameSnapshot','IssueDate','Total','Status','PaymentStatus','PdfUrl'], fields: ['OrderId','IssueDate','DocumentType'] },
  Tasks: { label: 'משימות', singular: 'משימה', route: '/tasks', id: 'TaskId', columns: ['Title','DueDate','Priority','Status'], fields: ['Title','DueDate','Priority','CustomerId','Notes'] },
};
export const LABELS = {OrderNumber:'מספר הזמנה',PaymentMode:'מצב תשלום',PaymentStatus:'מצב התשלום',PaymentReference:'אסמכתת דמו',TrackingNumber:'מספר מעקב פיקטיבי',ShipmentId:'מזהה משלוח',Carrier:'מוביל דמו',RecipientName:'נמען',PayerName:'שם המשלם',PayerEmail:'דוא״ל משלם',ShippingAddress:'כתובת למשלוח',ConfirmationEmailStatus:'אישור במייל',ConfirmationMessageId:'אסמכתת מייל', ImagePath:'תמונה',PriceDate:'תאריך מחיר',DataOrigin:'מקור',Name:'שם', Email:'דוא״ל', Phone:'טלפון', Company:'חברה', Address:'כתובת', Notes:'הערות', Status:'מצב', CustomerId:'לקוח', OrderId:'מספר הזמנה', InvoiceId:'מזהה חשבונית', InvoiceNumber:'מספר מסמך', IssueDate:'תאריך מסמך', CustomerNameSnapshot:'שם הלקוח', Total:'סך הכול', Amount:'לפני מע״מ', VatAmount:'מע״מ', Price:'מחיר כולל מע״מ', StockQuantity:'יחידות במלאי', SKU:'מק״ט', Category:'קטגוריה', Title:'כותרת', DueDate:'תאריך יעד', Priority:'עדיפות', DocumentType:'סוג מסמך', PdfUrl:'מסמך', Quantity:'כמות', DoNotContact:'אין לפנות בדוא״ל', ErrorMessage:'פירוט תקלה', Version:'גרסת רשומה' };
export const STATUSES = {demo:'דמו בלבד',simulated_paid:'שולם בדמו',pending:'ממתין',sent:'נשלח',label_created:'משלוח דמו נוצר',in_transit:'בדרך — דמו', new:'חדש', active:'פעיל', inactive:'לא פעיל', ready:'מוכן לפנייה', drafted:'טיוטת פנייה', contacted:'נוצר קשר', replied:'התקבלה תשובה', qualified:'מתאים', closed:'סגור', duplicate:'כפול', unsubscribed:'הוסר מפניות', error:'דורש טיפול', queued:'בתור להפקה', issued:'הופק', paid:'שולם', cancelled:'בוטל', open:'פתוח', done:'הושלם', in_progress:'בטיפול', pending_payment:'ממתין לתשלום', processing:'בטיפול', ready_for_pickup:'מוכן לאיסוף', shipped:'נשלח', delivered:'נמסר', returned:'הוחזר', validated:'אומת', generating:'בהפקה', void:'מסמך מבוטל', normal:'רגילה', high:'גבוהה', low:'נמוכה', invoice:'חשבונית', tax_invoice:'חשבונית מס', receipt:'קבלה' };
export const money = value => new Intl.NumberFormat('he-IL',{style:'currency',currency:'ILS',minimumFractionDigits:2}).format(Number(value ?? 0));
export const displayDate = value => value && Number.isFinite(Date.parse(value)) ? new Intl.DateTimeFormat('en-GB',{day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Asia/Jerusalem'}).format(new Date(value)) : '—';
export const israelDate = value => new Intl.DateTimeFormat('en-CA',{year:'numeric',month:'2-digit',day:'2-digit',timeZone:'Asia/Jerusalem'}).format(new Date(value));
export function totalsFromLines(lines, issueDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(issueDate) || !Number.isFinite(Date.parse(issueDate+'T12:00:00Z')) || new Date(issueDate+'T12:00:00Z').toISOString().slice(0,10)!==issueDate) throw new Error('תאריך מסמך אינו תקין');
  if (!Array.isArray(lines) || !lines.length || lines.length>100) throw new Error('יש לבחור בין פריט אחד למאה פריטים');
  const grossAgorot=lines.reduce((sum,line)=>{
    if (!Number.isSafeInteger(line.UnitPriceAgorot) || line.UnitPriceAgorot<0 || !Number.isSafeInteger(line.Quantity) || line.Quantity<1 || line.Quantity>10000) throw new Error('כמות או מחיר אינם תקינים');
    const next=sum+line.UnitPriceAgorot*line.Quantity;
    if (!Number.isSafeInteger(next) || next>1e11) throw new Error('סכום המסמך גדול מדי');
    return next;
  },0);
  const ratePercent=issueDate<'2025-01-01'?17:18;
  const netAgorot=Math.floor((grossAgorot*100+Math.floor((100+ratePercent)/2))/(100+ratePercent));
  return {grossAgorot,netAgorot,vatAgorot:grossAgorot-netAgorot,ratePercent};
}
export function safeDocumentUrl(value) {
  try {const u=new URL(value);return u.protocol==='https:' && u.hostname==='drive.google.com' && /^\/file\/d\/[A-Za-z0-9_-]+\/view$/.test(u.pathname)?u.href:null;} catch {return null;}
}
