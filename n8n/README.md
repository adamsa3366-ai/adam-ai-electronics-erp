# מפתח התהליכים

כל שם מוביל לקובץ ההגדרה. העמודה האחרונה מקשרת לתהליכי המשנה שנקראים ממנו.

| תהליך | צמתים | תהליכים מקושרים |
|---|---:|---|
| [ERP • WF1 • אימות חשבונית וחישוב מע״מ](main/WF1.json) | 3 | [אימות חשבונית תחת נעילת כתיבה](helpers/erpInvoiceQueueW.json) |
| [ERP • WF3 • קליטה וסינון לידים](main/WF3.json) | 3 | [קליטת לידים בכותר יחיד ושחזור תור](helpers/erpLeadWriter01.json) |
| [ERP • WF4a • פנייה מכירתית אחת](main/WF4a.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [בחירת ליד או חידוש פנייה קיימת](helpers/erpSalesSelect1.json) · [פנייה יחידה עם שחזור עמיד](helpers/erpSalesRun001.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [ERP • WF4b • בדיקת תשובות והסרה](main/WF4b.json) | 7 | [איתור תשובות פנייה בכל עמודי התור](helpers/erpReplyInbox01.json) · [טיפול בתשובה בכותר יחיד](helpers/erpReplyWriter01.json) |
| [ERP • WF5 • שירות לקוחות בטלגרם](main/WF5.json) | 7 | [AI Agent • שירות לקוחות](agents/ServiceAgent.json) · [אימות תמונת מוצר לפני שליחה](helpers/erpServicePhoto1.json) |
| [ERP • WF6 • טעינת מדיניות למאגר הידע](main/WF6.json) | 6 |  |
| [ERP • WF7 • טעינת מוצרים למאגר הידע](main/WF7.json) | 7 |  |
| [ERP • WF8 • הפקת חשבונית ושמירה ומשלוח](main/WF8.json) | 6 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [בחירת חשבונית אחת מהתור](helpers/erpInvoiceSelect.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [ERP • WF9 • AI Agent • מנהל העסק](main/WF9.json) | 6 | [חישוב דוח כספי לבעלים](helpers/erpManagerReport.json) |
| [ERP • WF13 • API מאומת לממשק Base44](main/WF13.json) | 4 | [גבול שירות הממשק המאומת](helpers/erpApiRouter001.json) |
| [ERP • תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) | 4 |  |
| [ERP • חשבונית העסקה מתוך אותה בקשת אישור](helpers/erpApiAutoInv01.json) | 6 | [אימות טפסים לפני כתיבה עסקית](helpers/erpApiWriteGuard.json) · [חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) · [כתיבת חשבונית או בקשת הפקה קיימת](helpers/erpApiInvoices01.json) |
| [ERP • צאט ממשק עם סוכן החנות](helpers/erpApiChat00001.json) | 4 | [AI Agent • שירות לקוחות](agents/ServiceAgent.json) |
| [ERP • חישוב דשבורד עסקי באגורות](helpers/erpApiDashboard.json) | 7 | [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) |
| [ERP • טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) | 6 |  |
| [ERP • איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) | 4 |  |
| [ERP • אימות חוזה בקשה וזהות בעלים](helpers/erpApiGuard0001.json) | 5 |  |
| [ERP • תכנון חשבונית מעסקה מאושרת](helpers/erpApiInvPlan001.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [ERP • אישור מסמך לתור תחת אותה נעילה](helpers/erpApiInvQueue01.json) | 5 | [אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) |
| [ERP • אימות תור רק אחרי שמירת רשומת מסמך](helpers/erpApiInvSaved01.json) | 4 | [אישור מסמך לתור תחת אותה נעילה](helpers/erpApiInvQueue01.json) |
| [ERP • יצירת מסמך חדש ואימות לפני תור](helpers/erpApiInvoiceNew.json) | 6 | [תכנון חשבונית מעסקה מאושרת](helpers/erpApiInvPlan001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) · [אימות תור רק אחרי שמירת רשומת מסמך](helpers/erpApiInvSaved01.json) |
| [ERP • טיפול חוזר במסמך קיים ללא כפילות](helpers/erpApiInvoiceOld.json) | 6 | [אישור מסמך לתור תחת אותה נעילה](helpers/erpApiInvQueue01.json) |
| [ERP • כתיבת חשבונית או בקשת הפקה קיימת](helpers/erpApiInvoices01.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [יצירת מסמך חדש ואימות לפני תור](helpers/erpApiInvoiceNew.json) · [טיפול חוזר במסמך קיים ללא כפילות](helpers/erpApiInvoiceOld.json) |
| [ERP • יצירת חשבונית אוטומטית לעסקה שאושרה](helpers/erpApiOrderAfter.json) | 7 | [חשבונית העסקה מתוך אותה בקשת אישור](helpers/erpApiAutoInv01.json) |
| [ERP • שחזור אישור עסקה ומזהה חשבונית](helpers/erpApiOrderAgain.json) | 6 | [חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [ERP • אימות עסקה לפני אישור וחשבונית](helpers/erpApiOrderCheck.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) |
| [ERP • אישור או עדכון הזמנה עם גרסה](helpers/erpApiOrderEdit1.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [בדיקת גרסת הזמנה ומעבר מצב מותר](helpers/erpApiOrderEditP.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) · [יצירת חשבונית אוטומטית לעסקה שאושרה](helpers/erpApiOrderAfter.json) |
| [ERP • בדיקת גרסת הזמנה ומעבר מצב מותר](helpers/erpApiOrderEditP.json) | 7 | [אימות עסקה לפני אישור וחשבונית](helpers/erpApiOrderCheck.json) |
| [ERP • יצירת הזמנה פעם אחת לפי מזהה קבוע](helpers/erpApiOrderMake1.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [יצירת הזמנה חדשה אחרי בדיקת קטלוג](helpers/erpApiOrderNew01.json) |
| [ERP • יצירת הזמנה חדשה אחרי בדיקת קטלוג](helpers/erpApiOrderNew01.json) | 5 | [תכנון הזמנה ממחיר ומלאי חיים](helpers/erpApiOrderPlan1.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • תכנון הזמנה ממחיר ומלאי חיים](helpers/erpApiOrderPlan1.json) | 5 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) |
| [ERP • ניהול טיוטת הזמנה ואישור עסקה](helpers/erpApiOrders0001.json) | 5 | [יצירת הזמנה פעם אחת לפי מזהה קבוע](helpers/erpApiOrderMake1.json) · [אישור או עדכון הזמנה עם גרסה](helpers/erpApiOrderEdit1.json) · [הפרדת טיוטה רגילה מקופת דמו](helpers/erpDemoDispatch1.json) |
| [ERP • שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) | 6 |  |
| [ERP • ניתוב קריאות דשבורד ורשומות](helpers/erpApiReadRoute.json) | 4 | [חישוב דשבורד עסקי באגורות](helpers/erpApiDashboard.json) · [קריאה חיפוש ועימוד לממשק](helpers/erpApiRecords01.json) |
| [ERP • קריאה חיפוש ועימוד לממשק](helpers/erpApiRecords01.json) | 7 |  |
| [ERP • שחזור נתונים וקישור מסמך קשור](helpers/erpApiReplayData1.json) | 4 | [שחזור אישור עסקה ומזהה חשבונית](helpers/erpApiOrderAgain.json) |
| [ERP • גבול שירות הממשק המאומת](helpers/erpApiRouter001.json) | 7 | [אימות חוזה בקשה וזהות בעלים](helpers/erpApiGuard0001.json) · [ניתוב קריאות דשבורד ורשומות](helpers/erpApiReadRoute.json) · [צאט ממשק עם סוכן החנות](helpers/erpApiChat00001.json) · [כתיבת API עם נעילה ושחרור מובטח](helpers/erpApiWriter0001.json) |
| [ERP • כתיבת לקוחות לידים ומשימות](helpers/erpApiSimple0001.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [תכנון כתיבת לקוח ליד או משימה](helpers/erpApiSimplePlan.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • תכנון כתיבת לקוח ליד או משימה](helpers/erpApiSimplePlan.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [ERP • שחזור בקשה שהושלמה בלי כתיבה](helpers/erpApiWriteAgain.json) | 5 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שחזור נתונים וקישור מסמך קשור](helpers/erpApiReplayData1.json) |
| [ERP • בדיקת כתיבה לפני פתיחת בקשה](helpers/erpApiWriteCheck.json) | 7 | [אימות טפסים לפני כתיבה עסקית](helpers/erpApiWriteGuard.json) · [חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) · [יומן בקשות ללא העתקת נתוני העסק](helpers/erpApiWriteLog1.json) · [פעולה אחת או שחזור בקשה קיימת](helpers/erpApiWriteMaster.json) |
| [ERP • סימון בקשה שהושלמה אחרי אישור עסקי](helpers/erpApiWriteDone1.json) | 4 |  |
| [ERP • אימות טפסים לפני כתיבה עסקית](helpers/erpApiWriteGuard.json) | 6 |  |
| [ERP • ניתוב כתיבה לפי סוג רשומה](helpers/erpApiWriteKind1.json) | 6 | [כתיבת לקוחות לידים ומשימות](helpers/erpApiSimple0001.json) · [ניהול טיוטת הזמנה ואישור עסקה](helpers/erpApiOrders0001.json) · [כתיבת חשבונית או בקשת הפקה קיימת](helpers/erpApiInvoices01.json) |
| [ERP • יומן בקשות ללא העתקת נתוני העסק](helpers/erpApiWriteLog1.json) | 5 |  |
| [ERP • פעולה אחת או שחזור בקשה קיימת](helpers/erpApiWriteMaster.json) | 7 | [שחזור בקשה שהושלמה בלי כתיבה](helpers/erpApiWriteAgain.json) · [ניתוב כתיבה לפי סוג רשומה](helpers/erpApiWriteKind1.json) · [סימון בקשה שהושלמה אחרי אישור עסקי](helpers/erpApiWriteDone1.json) |
| [ERP • חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) | 6 |  |
| [ERP • כתיבת API עם נעילה ושחרור מובטח](helpers/erpApiWriter0001.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [בדיקת כתיבה לפני פתיחת בקשה](helpers/erpApiWriteCheck.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [ERP • חיפוש סמנטי בקטלוג](helpers/erpCatalogRag001.json) | 5 |  |
| [ERP • קופת דמו מלאה עד אישור במייל](helpers/erpDemoComplete1.json) | 7 | [משלוח דמו יחיד להזמנה](helpers/erpDemoShip0001.json) · [תשלום דמו מאושר ללא סליקה](helpers/erpDemoPay0001.json) · [חשבונית העסקה מתוך אותה בקשת אישור](helpers/erpApiAutoInv01.json) · [אימות שלבי קופת דמו לפני משלוח](helpers/erpDemoDeps0001.json) · [שחזור אישור הזמנה שנשלח](helpers/erpDemoMailWrap1.json) |
| [ERP • אימות שלבי קופת דמו לפני משלוח](helpers/erpDemoDeps0001.json) | 4 |  |
| [ERP • הפרדת טיוטה רגילה מקופת דמו](helpers/erpDemoDispatch1.json) | 5 | [קופת דמו מלאה עד אישור במייל](helpers/erpDemoComplete1.json) |
| [ERP • אישור הזמנה בדואר עם נקודת שחזור](helpers/erpDemoMail0001.json) | 7 | [שמירת עבודת הפקה חדשה](helpers/erpInvoiceJobNew.json) · [משלוח אישור הזמנה ללא כפילות](helpers/erpOrderEmail01.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • שחזור אישור הזמנה שנשלח](helpers/erpDemoMailWrap1.json) | 4 | [אישור הזמנה בדואר עם נקודת שחזור](helpers/erpDemoMail0001.json) |
| [ERP • תשלום דמו מאושר ללא סליקה](helpers/erpDemoPay0001.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [אימות עסקה לפני אישור וחשבונית](helpers/erpApiOrderCheck.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • משלוח דמו יחיד להזמנה](helpers/erpDemoShip0001.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • פתיחת ניסיון להפקת חשבונית](helpers/erpInvoiceBegin1.json) | 5 | [שחזור או הקצאת עבודת חשבונית](helpers/erpInvoiceReserve.json) |
| [ERP • אימות מסמך ועסקה לפני הפקה](helpers/erpInvoiceCheck1.json) | 7 |  |
| [ERP • קריאת מקורות ופרטי מס לחשבונית](helpers/erpInvoiceContext.json) | 6 | [איתור לקוח למסמך](helpers/erpInvoiceCust01.json) · [איתור הזמנה למסמך](helpers/erpInvoiceOrder1.json) |
| [ERP • איתור לקוח למסמך](helpers/erpInvoiceCust01.json) | 4 |  |
| [ERP • אימות תוכן מול קובץ שנשמר](helpers/erpInvoiceDigest.json) | 4 | [עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) |
| [ERP • סיום עבודה בלי איפוס מספור](helpers/erpInvoiceDone01.json) | 4 |  |
| [ERP • שחזור טיוטת החשבונית](helpers/erpInvoiceDraft1.json) | 6 | [יצירת טיוטת מייל ושמירת מזהה](helpers/erpInvoiceDraftN.json) |
| [ERP • יצירת טיוטת מייל ושמירת מזהה](helpers/erpInvoiceDraftN.json) | 6 | [עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) |
| [ERP • שמירה עמידה של חשבונית בדרייב](helpers/erpInvoiceDrive1.json) | 7 | [הקצאת מזהה קובץ עמיד](helpers/erpInvoiceFileId.json) · [יצירת קובץ לפי מזהה שנשמר](helpers/erpInvoiceFileNew.json) · [העלאת תוכן ואימות מסמך](helpers/erpInvoiceUpload1.json) |
| [ERP • משלוח חשבונית עמיד לניסיון חוזר](helpers/erpInvoiceEmail1.json) | 7 | [שחזור טיוטת החשבונית](helpers/erpInvoiceDraft1.json) · [שליחת טיוטה ובירור תוצאה](helpers/erpInvoiceSend01.json) |
| [ERP • רישום תקלה וניסיון חוזר לחשבונית](helpers/erpInvoiceError1.json) | 7 |  |
| [ERP • שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) | 5 | [רישום תקלה וניסיון חוזר לחשבונית](helpers/erpInvoiceError1.json) |
| [ERP • הקצאת מזהה קובץ עמיד](helpers/erpInvoiceFileId.json) | 7 |  |
| [ERP • יצירת קובץ לפי מזהה שנשמר](helpers/erpInvoiceFileNew.json) | 6 |  |
| [ERP • סיום חשבונית אחרי שמירה ומשלוח](helpers/erpInvoiceFinal1.json) | 6 | [סיום עבודה בלי איפוס מספור](helpers/erpInvoiceDone01.json) |
| [ERP • עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) | 5 |  |
| [ERP • שמירת עבודת הפקה חדשה](helpers/erpInvoiceJobNew.json) | 7 |  |
| [ERP • הקצאת מספר ושמירת עבודה](helpers/erpInvoiceNewNum.json) | 6 | [קריאת מספור שכבר הוקצה](helpers/erpInvoiceNums01.json) · [בדיקת תכנית מספור מסמך](helpers/erpInvoicePlan01.json) · [שמירת עבודת הפקה חדשה](helpers/erpInvoiceJobNew.json) |
| [ERP • קריאת מספור שכבר הוקצה](helpers/erpInvoiceNums01.json) | 4 |  |
| [ERP • איתור הזמנה למסמך](helpers/erpInvoiceOrder1.json) | 4 |  |
| [ERP • בדיקת תכנית מספור מסמך](helpers/erpInvoicePlan01.json) | 5 |  |
| [ERP • עיבוד מסמך אחד תחת נעילה](helpers/erpInvoiceProcess.json) | 7 | [שחזור סיום מסמך שכבר הופק](helpers/erpInvoiceReDone.json) · [אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) · [הפקת חשבונית שמירה ומשלוח](helpers/erpInvoiceRun001.json) · [שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) |
| [ERP • אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) | 6 | [קריאת מקורות ופרטי מס לחשבונית](helpers/erpInvoiceContext.json) · [אימות מסמך ועסקה לפני הפקה](helpers/erpInvoiceCheck1.json) |
| [ERP • אימות חשבונית תחת נעילת כתיבה](helpers/erpInvoiceQueueW.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) · [רישום תקלה וניסיון חוזר לחשבונית](helpers/erpInvoiceError1.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [ERP • שחזור סיום מסמך שכבר הופק](helpers/erpInvoiceReDone.json) | 5 | [סיום עבודה בלי איפוס מספור](helpers/erpInvoiceDone01.json) |
| [ERP • שחזור או הקצאת עבודת חשבונית](helpers/erpInvoiceReserve.json) | 7 | [הקצאת מספר ושמירת עבודה](helpers/erpInvoiceNewNum.json) |
| [ERP • הפקת חשבונית שמירה ומשלוח](helpers/erpInvoiceRun001.json) | 7 | [פתיחת ניסיון להפקת חשבונית](helpers/erpInvoiceBegin1.json) · [שמירה עמידה של חשבונית בדרייב](helpers/erpInvoiceDrive1.json) · [משלוח חשבונית עמיד לניסיון חוזר](helpers/erpInvoiceEmail1.json) · [סיום חשבונית אחרי שמירה ומשלוח](helpers/erpInvoiceFinal1.json) · [שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) · [שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) |
| [ERP • בחירת חשבונית אחת מהתור](helpers/erpInvoiceSelect.json) | 7 | [עיבוד מסמך אחד תחת נעילה](helpers/erpInvoiceProcess.json) |
| [ERP • שליחת טיוטה ובירור תוצאה](helpers/erpInvoiceSend01.json) | 7 | [בירור חשבונית בנשלחו](helpers/erpInvoiceSentQ1.json) |
| [ERP • בירור חשבונית בנשלחו](helpers/erpInvoiceSentQ1.json) | 5 | [בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) |
| [ERP • העלאת תוכן ואימות מסמך](helpers/erpInvoiceUpload1.json) | 7 | [עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) · [אימות תוכן מול קובץ שנשמר](helpers/erpInvoiceDigest.json) |
| [ERP • ניתוב חיפוש למקורות העסק](helpers/erpKnowledgeTool.json) | 5 | [חיפוש במדיניות העסק](helpers/erpPolicySearch1.json) · [חיפוש מוצר לפי שאלה או מזהה](helpers/erpProductLookup.json) |
| [ERP • קליטת ליד חדש ובדיקת כפילות](helpers/erpLeadScan0001.json) | 7 | [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • קליטת לידים בכותר יחיד ושחזור תור](helpers/erpLeadWriter01.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [קליטת ליד חדש ובדיקת כפילות](helpers/erpLeadScan0001.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [ERP • חישוב דוח כספי לבעלים](helpers/erpManagerReport.json) | 6 |  |
| [ERP • שחזור טיוטת אישור הזמנה](helpers/erpOrderDraft01.json) | 6 | [יצירת טיוטת אישור הזמנה](helpers/erpOrderDraftN1.json) |
| [ERP • יצירת טיוטת אישור הזמנה](helpers/erpOrderDraftN1.json) | 5 |  |
| [ERP • משלוח אישור הזמנה ללא כפילות](helpers/erpOrderEmail01.json) | 7 | [שחזור טיוטת אישור הזמנה](helpers/erpOrderDraft01.json) · [שליחת אותו אישור הזמנה](helpers/erpOrderSend001.json) |
| [ERP • שליחת אותו אישור הזמנה](helpers/erpOrderSend001.json) | 7 | [בירור אישור הזמנה בנשלחו](helpers/erpOrderSentQ01.json) |
| [ERP • בירור אישור הזמנה בנשלחו](helpers/erpOrderSentQ01.json) | 5 | [בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) |
| [ERP • חיפוש במדיניות העסק](helpers/erpPolicySearch1.json) | 5 |  |
| [ERP • חיפוש מוצר לפי שאלה או מזהה](helpers/erpProductLookup.json) | 6 | [חיפוש סמנטי בקטלוג](helpers/erpCatalogRag001.json) |
| [ERP • שחרור נעילת כתיבה](helpers/erpRelease000001.json) | 3 |  |
| [ERP • טיפול בתשובה עסקית מאומתת](helpers/erpReplyCore001.json) | 7 | [שיוך תשובה למשלוח מוכר בלבד](helpers/erpReplyMatch01.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [זיהוי תשובה ובקשת הסרה מפורשת](helpers/erpReplyPlan001.json) · [אישור תשובה וסימון טיפול](helpers/erpReplySave001.json) |
| [ERP • איתור תשובות פנייה בכל עמודי התור](helpers/erpReplyInbox01.json) | 6 |  |
| [ERP • שמירת מצב תשובה ללא עדכון כפול](helpers/erpReplyLeadSave.json) | 4 | [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • שיוך תשובה למשלוח מוכר בלבד](helpers/erpReplyMatch01.json) | 4 |  |
| [ERP • זיהוי תשובה ובקשת הסרה מפורשת](helpers/erpReplyPlan001.json) | 5 |  |
| [ERP • אישור תשובה וסימון טיפול](helpers/erpReplySave001.json) | 7 | [שמירת מצב תשובה ללא עדכון כפול](helpers/erpReplyLeadSave.json) |
| [ERP • טיפול בתשובה בכותר יחיד](helpers/erpReplyWriter01.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [טיפול בתשובה עסקית מאומתת](helpers/erpReplyCore001.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [ERP • תקרת ניסיונות טכניים לפנייה](helpers/erpSalesBegin01.json) | 7 | [הוצאת ניסיון תקול מהתור](helpers/erpSalesLeadFault.json) |
| [ERP • משלוח טיוטת פנייה ובירור תוצאה](helpers/erpSalesConsume.json) | 6 | [בירור פנייה בנשלחו](helpers/erpSalesSentQ01.json) |
| [ERP • סיום פנייה אחרי אישור מקור](helpers/erpSalesDone001.json) | 7 | [השלמת משלוח בלי דריסת ליד](helpers/erpSalesFinalize.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [ERP • שחזור טיוטה בלי צריכת מודל חוזרת](helpers/erpSalesDraft01.json) | 5 | [AI Agent • מכירות](agents/SalesAgent.json) |
| [ERP • אימות טיוטת הפנייה לפני שליחה](helpers/erpSalesDraftChk.json) | 5 |  |
| [ERP • AI Agent • מכירות](agents/SalesAgent.json) | 7 |  |
| [ERP • השלמת משלוח בלי דריסת ליד](helpers/erpSalesFinalize.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שמירת ליד אחרי אישור משלוח](helpers/erpSalesLeadSave.json) |
| [ERP • הוצאת ניסיון תקול מהתור](helpers/erpSalesLeadFault.json) | 5 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • שמירת ליד אחרי אישור משלוח](helpers/erpSalesLeadSave.json) | 4 | [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [ERP • בחירת פנייה אחת בלי משלוח המוני](helpers/erpSalesNew0001.json) | 5 | [שמירת זהות ניסיון פנייה](helpers/erpSalesReserve.json) |
| [ERP • שמירת זהות ניסיון פנייה](helpers/erpSalesReserve.json) | 6 |  |
| [ERP • פנייה יחידה עם שחזור עמיד](helpers/erpSalesRun001.json) | 7 | [אימות פנייה לפני צריכת מודל](helpers/erpSalesStart01.json) · [שחזור טיוטה בלי צריכת מודל חוזרת](helpers/erpSalesDraft01.json) · [שליחת פנייה מאומתת יחידה](helpers/erpSalesSend001.json) · [סיום פנייה אחרי אישור מקור](helpers/erpSalesDone001.json) |
| [ERP • בחירת ליד או חידוש פנייה קיימת](helpers/erpSalesSelect1.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [בחירת פנייה אחת בלי משלוח המוני](helpers/erpSalesNew0001.json) |
| [ERP • שליחת פנייה מאומתת יחידה](helpers/erpSalesSend001.json) | 6 | [שער נמען וגרסה לפני משלוח](helpers/erpSalesSendGate.json) · [אימות טיוטת הפנייה לפני שליחה](helpers/erpSalesDraftChk.json) · [משלוח טיוטת פנייה ובירור תוצאה](helpers/erpSalesConsume.json) |
| [ERP • שער נמען וגרסה לפני משלוח](helpers/erpSalesSendGate.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [ERP • בירור פנייה בנשלחו](helpers/erpSalesSentQ01.json) | 5 | [בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) |
| [ERP • אימות פנייה לפני צריכת מודל](helpers/erpSalesStart01.json) | 5 | [תקרת ניסיונות טכניים לפנייה](helpers/erpSalesBegin01.json) · [שער נמען וגרסה לפני משלוח](helpers/erpSalesSendGate.json) |
| [ERP • עימוד מועמדי משלוח לאסמכתה](helpers/erpSentList0001.json) | 6 |  |
| [ERP • בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) | 6 | [עימוד מועמדי משלוח לאסמכתה](helpers/erpSentList0001.json) · [אימות הודעת משלוח מקורית](helpers/erpSentMatch001.json) |
| [ERP • אימות הודעת משלוח מקורית](helpers/erpSentMatch001.json) | 5 |  |
| [ERP • AI Agent • שירות לקוחות](agents/ServiceAgent.json) | 7 | [ניתוב חיפוש למקורות העסק](helpers/erpKnowledgeTool.json) |
| [ERP • אימות תמונת מוצר לפני שליחה](helpers/erpServicePhoto1.json) | 5 |  |
| [ERP • שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) | 3 | [שחרור נעילת כתיבה](helpers/erpRelease000001.json) |
