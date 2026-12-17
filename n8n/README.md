# Adam AI Electronics · תהליכי n8n

10 תהליכים ראשיים ו־134 תהליכי עזר. [מפתח החיפוש](index.html) נפתח בדפדפן לאחר הורדת התיקייה בשלמותה. לחצו על שם התהליך לצפייה בתמונה מלאה.

העותק להגשה כולל מזהי דוגמה והגדרות כבויות. מזהי התהליכים המוצגים בצילומים הם מזהי המקור.

צילומי הקנבס הופקו בתצוגה מבודדת של n8n. סמלי אזהרה עשויים להופיע משום שחשבונות הספקים אינם מחוברים לתצוגה. הספירה בטבלה אינה כוללת פתקיות.

## תהליכים ראשיים

| תהליך וצילום | הגדרה | צמתים | מפעיל |
|---|---|---:|---|
| [WF1 • אימות חשבונית וחישוב מע״מ](screenshots/WF1.png) | [JSON](main/WF1.json) | 3 | [אימות חשבונית תחת נעילת כתיבה](helpers/erpInvoiceQueueW.json) |
| [WF3 • קליטה וסינון לידים](screenshots/WF3.png) | [JSON](main/WF3.json) | 5 | [קליטת לידים בכותר יחיד ושחזור תור](helpers/erpLeadWriter01.json) |
| [WF4a • פנייה מכירתית אחת](screenshots/WF4a.png) | [JSON](main/WF4a.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [בחירת ליד או חידוש פנייה קיימת](helpers/erpSalesSelect1.json) · [פנייה יחידה עם שחזור עמיד](helpers/erpSalesRun001.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [WF4b • בדיקת תשובות והסרה](screenshots/WF4b.png) | [JSON](main/WF4b.json) | 7 | [איתור תשובות פנייה בכל עמודי התור](helpers/erpReplyInbox01.json) · [טיפול בתשובה בכותר יחיד](helpers/erpReplyWriter01.json) |
| [WF5 • שירות לקוחות בטלגרם](screenshots/WF5.png) | [JSON](main/WF5.json) | 7 | [זיכרון הזמנה לפי שיחה פרטית](helpers/erpServiceMem29.json) · [אימות תמונת מוצר לפני שליחה](helpers/erpServicePhoto1.json) |
| [WF6 • טעינת מדיניות למאגר הידע](screenshots/WF6.png) | [JSON](main/WF6.json) | 6 |  |
| [WF7 • טעינת מוצרים למאגר הידע](screenshots/WF7.png) | [JSON](main/WF7.json) | 7 |  |
| [WF8 • הפקת חשבונית ושמירה ומשלוח](screenshots/WF8.png) | [JSON](main/WF8.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [בחירת חשבונית אחת מהתור](helpers/erpInvoiceSelect.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) · [התאמת מלאי לעסקאות ולביטולים](helpers/erpStockSync29.json) |
| [WF9 • AI Agent • מנהל העסק](screenshots/WF9.png) | [JSON](main/WF9.json) | 7 | [WF9 • בדיקת בעלים ודוח אורחים נפרד](helpers/erpReportScope24.json) |
| [WF13 • API מאומת לממשק Base44](screenshots/WF13.png) | [JSON](main/WF13.json) | 4 | [גבול שירות הממשק המאומת](helpers/erpApiRouter001.json) |

## תהליכי עזר

| תהליך וצילום | הגדרה | צמתים | מפעיל |
|---|---|---:|---|
| [תפיסת נעילת כתיבה](screenshots/erpAcquire000001.png) | [JSON](helpers/erpAcquire000001.json) | 4 |  |
| [חשבונית העסקה מתוך אותה בקשת אישור](screenshots/erpApiAutoInv01.png) | [JSON](helpers/erpApiAutoInv01.json) | 6 | [אימות טפסים לפני כתיבה עסקית](helpers/erpApiWriteGuard.json) · [חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) · [כתיבת חשבונית או בקשת הפקה קיימת](helpers/erpApiInvoices01.json) |
| [צאט ממשק עם סוכן החנות](screenshots/erpApiChat00001.png) | [JSON](helpers/erpApiChat00001.json) | 4 | [AI Agent • שירות לקוחות](agents/ServiceAgent.json) |
| [חישוב דשבורד עסקי באגורות](screenshots/erpApiDashboard.png) | [JSON](helpers/erpApiDashboard.json) | 7 | [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) |
| [טעינת טבלה לחישוב דשבורד](screenshots/erpApiDataset01.png) | [JSON](helpers/erpApiDataset01.json) | 6 |  |
| [איתור מזהה עסקי יחיד לפני כתיבה](screenshots/erpApiFind0001.png) | [JSON](helpers/erpApiFind0001.json) | 4 |  |
| [אימות חוזה בקשה וזהות בעלים](screenshots/erpApiGuard0001.png) | [JSON](helpers/erpApiGuard0001.json) | 5 |  |
| [תכנון חשבונית מעסקה מאושרת](screenshots/erpApiInvPlan001.png) | [JSON](helpers/erpApiInvPlan001.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [אישור מסמך לתור תחת אותה נעילה](screenshots/erpApiInvQueue01.png) | [JSON](helpers/erpApiInvQueue01.json) | 5 | [אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) |
| [אימות תור רק אחרי שמירת רשומת מסמך](screenshots/erpApiInvSaved01.png) | [JSON](helpers/erpApiInvSaved01.json) | 4 | [אישור מסמך לתור תחת אותה נעילה](helpers/erpApiInvQueue01.json) |
| [יצירת מסמך חדש ואימות לפני תור](screenshots/erpApiInvoiceNew.png) | [JSON](helpers/erpApiInvoiceNew.json) | 6 | [תכנון חשבונית מעסקה מאושרת](helpers/erpApiInvPlan001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) · [אימות תור רק אחרי שמירת רשומת מסמך](helpers/erpApiInvSaved01.json) |
| [טיפול חוזר במסמך קיים ללא כפילות](screenshots/erpApiInvoiceOld.png) | [JSON](helpers/erpApiInvoiceOld.json) | 6 | [אישור מסמך לתור תחת אותה נעילה](helpers/erpApiInvQueue01.json) |
| [כתיבת חשבונית או בקשת הפקה קיימת](screenshots/erpApiInvoices01.png) | [JSON](helpers/erpApiInvoices01.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [יצירת מסמך חדש ואימות לפני תור](helpers/erpApiInvoiceNew.json) · [טיפול חוזר במסמך קיים ללא כפילות](helpers/erpApiInvoiceOld.json) |
| [יצירת חשבונית אוטומטית לעסקה שאושרה](screenshots/erpApiOrderAfter.png) | [JSON](helpers/erpApiOrderAfter.json) | 7 | [חשבונית העסקה מתוך אותה בקשת אישור](helpers/erpApiAutoInv01.json) |
| [שחזור אישור עסקה ומזהה חשבונית](screenshots/erpApiOrderAgain.png) | [JSON](helpers/erpApiOrderAgain.json) | 6 | [חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [אימות עסקה לפני אישור וחשבונית](screenshots/erpApiOrderCheck.png) | [JSON](helpers/erpApiOrderCheck.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) |
| [אישור או עדכון הזמנה עם גרסה](screenshots/erpApiOrderEdit1.png) | [JSON](helpers/erpApiOrderEdit1.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [בדיקת גרסת הזמנה ומעבר מצב מותר](helpers/erpApiOrderEditP.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) · [יצירת חשבונית אוטומטית לעסקה שאושרה](helpers/erpApiOrderAfter.json) |
| [בדיקת גרסת הזמנה ומעבר מצב מותר](screenshots/erpApiOrderEditP.png) | [JSON](helpers/erpApiOrderEditP.json) | 7 | [אימות עסקה לפני אישור וחשבונית](helpers/erpApiOrderCheck.json) |
| [יצירת הזמנה פעם אחת לפי מזהה קבוע](screenshots/erpApiOrderMake1.png) | [JSON](helpers/erpApiOrderMake1.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [יצירת הזמנה חדשה אחרי בדיקת קטלוג](helpers/erpApiOrderNew01.json) |
| [יצירת הזמנה חדשה אחרי בדיקת קטלוג](screenshots/erpApiOrderNew01.png) | [JSON](helpers/erpApiOrderNew01.json) | 5 | [תכנון הזמנה ממחיר ומלאי חיים](helpers/erpApiOrderPlan1.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [תכנון הזמנה ממחיר ומלאי חיים](screenshots/erpApiOrderPlan1.png) | [JSON](helpers/erpApiOrderPlan1.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) |
| [ניהול טיוטת הזמנה ואישור עסקה](screenshots/erpApiOrders0001.png) | [JSON](helpers/erpApiOrders0001.json) | 5 | [יצירת הזמנה פעם אחת לפי מזהה קבוע](helpers/erpApiOrderMake1.json) · [אישור או עדכון הזמנה עם גרסה](helpers/erpApiOrderEdit1.json) · [הפרדת טיוטה רגילה מקופת דמו](helpers/erpDemoDispatch1.json) |
| [שמירה עסקית יחידה תחת נעילה](screenshots/erpApiPersist01.png) | [JSON](helpers/erpApiPersist01.json) | 6 |  |
| [ניתוב קריאות דשבורד ורשומות](screenshots/erpApiReadRoute.png) | [JSON](helpers/erpApiReadRoute.json) | 4 | [חישוב דשבורד עסקי באגורות](helpers/erpApiDashboard.json) · [קריאה חיפוש ועימוד לממשק](helpers/erpApiRecords01.json) |
| [קריאה חיפוש ועימוד לממשק](screenshots/erpApiRecords01.png) | [JSON](helpers/erpApiRecords01.json) | 7 |  |
| [שחזור נתונים וקישור מסמך קשור](screenshots/erpApiReplayData1.png) | [JSON](helpers/erpApiReplayData1.json) | 4 | [שחזור אישור עסקה ומזהה חשבונית](helpers/erpApiOrderAgain.json) |
| [גבול שירות הממשק המאומת](screenshots/erpApiRouter001.png) | [JSON](helpers/erpApiRouter001.json) | 7 | [אימות חוזה בקשה וזהות בעלים](helpers/erpApiGuard0001.json) · [ניתוב קריאות דשבורד ורשומות](helpers/erpApiReadRoute.json) · [צאט ממשק עם סוכן החנות](helpers/erpApiChat00001.json) · [כתיבת API עם נעילה ושחרור מובטח](helpers/erpApiWriter0001.json) |
| [כתיבת לקוחות לידים ומשימות](screenshots/erpApiSimple0001.png) | [JSON](helpers/erpApiSimple0001.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [תכנון כתיבת לקוח ליד או משימה](helpers/erpApiSimplePlan.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [תכנון כתיבת לקוח ליד או משימה](screenshots/erpApiSimplePlan.png) | [JSON](helpers/erpApiSimplePlan.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [שחזור בקשה שהושלמה בלי כתיבה](screenshots/erpApiWriteAgain.png) | [JSON](helpers/erpApiWriteAgain.json) | 5 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שחזור נתונים וקישור מסמך קשור](helpers/erpApiReplayData1.json) |
| [בדיקת כתיבה לפני פתיחת בקשה](screenshots/erpApiWriteCheck.png) | [JSON](helpers/erpApiWriteCheck.json) | 7 | [אימות טפסים לפני כתיבה עסקית](helpers/erpApiWriteGuard.json) · [חתימות בקשה ומזהה עסקי קבוע](helpers/erpApiWriteMeta.json) · [יומן בקשות ללא העתקת נתוני העסק](helpers/erpApiWriteLog1.json) · [פעולה אחת או שחזור בקשה קיימת](helpers/erpApiWriteMaster.json) |
| [סימון בקשה שהושלמה אחרי אישור עסקי](screenshots/erpApiWriteDone1.png) | [JSON](helpers/erpApiWriteDone1.json) | 4 |  |
| [אימות טפסים לפני כתיבה עסקית](screenshots/erpApiWriteGuard.png) | [JSON](helpers/erpApiWriteGuard.json) | 6 |  |
| [ניתוב כתיבה לפי סוג רשומה](screenshots/erpApiWriteKind1.png) | [JSON](helpers/erpApiWriteKind1.json) | 6 | [כתיבת לקוחות לידים ומשימות](helpers/erpApiSimple0001.json) · [ניהול טיוטת הזמנה ואישור עסקה](helpers/erpApiOrders0001.json) · [כתיבת חשבונית או בקשת הפקה קיימת](helpers/erpApiInvoices01.json) |
| [יומן בקשות ללא העתקת נתוני העסק](screenshots/erpApiWriteLog1.png) | [JSON](helpers/erpApiWriteLog1.json) | 5 |  |
| [פעולה אחת או שחזור בקשה קיימת](screenshots/erpApiWriteMaster.png) | [JSON](helpers/erpApiWriteMaster.json) | 7 | [שחזור בקשה שהושלמה בלי כתיבה](helpers/erpApiWriteAgain.json) · [ניתוב כתיבה לפי סוג רשומה](helpers/erpApiWriteKind1.json) · [סימון בקשה שהושלמה אחרי אישור עסקי](helpers/erpApiWriteDone1.json) |
| [חתימות בקשה ומזהה עסקי קבוע](screenshots/erpApiWriteMeta.png) | [JSON](helpers/erpApiWriteMeta.json) | 6 |  |
| [כתיבת API עם נעילה ושחרור מובטח](screenshots/erpApiWriter0001.png) | [JSON](helpers/erpApiWriter0001.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [בדיקת כתיבה לפני פתיחת בקשה](helpers/erpApiWriteCheck.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [חיפוש סמנטי בקטלוג](screenshots/erpCatalogRag001.png) | [JSON](helpers/erpCatalogRag001.json) | 5 |  |
| [החלטה אם לענות או לסיים טיפול](screenshots/erpConv26ce4d1fDispatch.png) | [JSON](helpers/erpConv26ce4d1fDispatch.json) | 7 | [מענה אחד בתוך שרשור הניסיון](helpers/erpConv26ce4d1fSend.json) |
| [מענה אחד בתוך שרשור הניסיון](screenshots/erpConv26ce4d1fSend.png) | [JSON](helpers/erpConv26ce4d1fSend.json) | 7 | [AI Agent • קטלוג והצעת מחיר](helpers/erpConv26ce4d1fText.json) |
| [AI Agent • קטלוג והצעת מחיר](screenshots/erpConv26ce4d1fText.png) | [JSON](helpers/erpConv26ce4d1fText.json) | 7 |  |
| [קופת דמו מלאה עד אישור במייל](screenshots/erpDemoComplete1.png) | [JSON](helpers/erpDemoComplete1.json) | 7 | [משלוח דמו יחיד להזמנה](helpers/erpDemoShip0001.json) · [אישור תשלום וסנכרון מלאי](helpers/erpPaidStock29.json) · [חשבונית העסקה מתוך אותה בקשת אישור](helpers/erpApiAutoInv01.json) · [אימות שלבי קופת דמו לפני משלוח](helpers/erpDemoDeps0001.json) · [שחזור אישור הזמנה שנשלח](helpers/erpDemoMailWrap1.json) |
| [אימות שלבי קופת דמו לפני משלוח](screenshots/erpDemoDeps0001.png) | [JSON](helpers/erpDemoDeps0001.json) | 4 |  |
| [הפרדת טיוטה רגילה מקופת דמו](screenshots/erpDemoDispatch1.png) | [JSON](helpers/erpDemoDispatch1.json) | 5 | [קופת דמו מלאה עד אישור במייל](helpers/erpDemoComplete1.json) |
| [אישור הזמנה בדואר עם נקודת שחזור](screenshots/erpDemoMail0001.png) | [JSON](helpers/erpDemoMail0001.json) | 7 | [שמירת עבודת הפקה חדשה](helpers/erpInvoiceJobNew.json) · [משלוח אישור הזמנה ללא כפילות](helpers/erpOrderEmail01.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [שחזור אישור הזמנה שנשלח](screenshots/erpDemoMailWrap1.png) | [JSON](helpers/erpDemoMailWrap1.json) | 7 | [אישור הזמנה בדואר עם נקודת שחזור](helpers/erpDemoMail0001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [תשלום דמו מאושר ללא סליקה](screenshots/erpDemoPay0001.png) | [JSON](helpers/erpDemoPay0001.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [אימות עסקה לפני אישור וחשבונית](helpers/erpApiOrderCheck.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [משלוח דמו יחיד להזמנה](screenshots/erpDemoShip0001.png) | [JSON](helpers/erpDemoShip0001.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [פתיחת ניסיון להפקת חשבונית](screenshots/erpInvoiceBegin1.png) | [JSON](helpers/erpInvoiceBegin1.json) | 5 | [שחזור או הקצאת עבודת חשבונית](helpers/erpInvoiceReserve.json) |
| [אימות מסמך ועסקה לפני הפקה](screenshots/erpInvoiceCheck1.png) | [JSON](helpers/erpInvoiceCheck1.json) | 7 |  |
| [קריאת מקורות ופרטי מס לחשבונית](screenshots/erpInvoiceContext.png) | [JSON](helpers/erpInvoiceContext.json) | 6 | [איתור לקוח למסמך](helpers/erpInvoiceCust01.json) · [איתור הזמנה למסמך](helpers/erpInvoiceOrder1.json) |
| [איתור לקוח למסמך](screenshots/erpInvoiceCust01.png) | [JSON](helpers/erpInvoiceCust01.json) | 4 |  |
| [אימות תוכן מול קובץ שנשמר](screenshots/erpInvoiceDigest.png) | [JSON](helpers/erpInvoiceDigest.json) | 4 | [עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) |
| [סיום עבודה בלי איפוס מספור](screenshots/erpInvoiceDone01.png) | [JSON](helpers/erpInvoiceDone01.json) | 6 |  |
| [שחזור טיוטת החשבונית](screenshots/erpInvoiceDraft1.png) | [JSON](helpers/erpInvoiceDraft1.json) | 6 | [יצירת טיוטת מייל ושמירת מזהה](helpers/erpInvoiceDraftN.json) |
| [יצירת טיוטת מייל ושמירת מזהה](screenshots/erpInvoiceDraftN.png) | [JSON](helpers/erpInvoiceDraftN.json) | 6 | [עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) |
| [שמירה עמידה של חשבונית בדרייב](screenshots/erpInvoiceDrive1.png) | [JSON](helpers/erpInvoiceDrive1.json) | 7 | [הקצאת מזהה קובץ עמיד](helpers/erpInvoiceFileId.json) · [יצירת קובץ לפי מזהה שנשמר](helpers/erpInvoiceFileNew.json) · [העלאת תוכן ואימות מסמך](helpers/erpInvoiceUpload1.json) |
| [משלוח חשבונית עמיד לניסיון חוזר](screenshots/erpInvoiceEmail1.png) | [JSON](helpers/erpInvoiceEmail1.json) | 7 | [שחזור טיוטת החשבונית](helpers/erpInvoiceDraft1.json) · [שליחת טיוטה ובירור תוצאה](helpers/erpInvoiceSend01.json) |
| [רישום תקלה וניסיון חוזר לחשבונית](screenshots/erpInvoiceError1.png) | [JSON](helpers/erpInvoiceError1.json) | 7 |  |
| [שמירת כשל ופינוי שיוך סופי](screenshots/erpInvoiceFault1.png) | [JSON](helpers/erpInvoiceFault1.json) | 5 | [רישום תקלה וניסיון חוזר לחשבונית](helpers/erpInvoiceError1.json) |
| [הקצאת מזהה קובץ עמיד](screenshots/erpInvoiceFileId.png) | [JSON](helpers/erpInvoiceFileId.json) | 7 |  |
| [יצירת קובץ לפי מזהה שנשמר](screenshots/erpInvoiceFileNew.png) | [JSON](helpers/erpInvoiceFileNew.json) | 6 |  |
| [סיום חשבונית אחרי שמירה ומשלוח](screenshots/erpInvoiceFinal1.png) | [JSON](helpers/erpInvoiceFinal1.json) | 6 | [סיום עבודה בלי איפוס מספור](helpers/erpInvoiceDone01.json) |
| [עיצוב מסמך וקובץ HTML](screenshots/erpInvoiceHtml01.png) | [JSON](helpers/erpInvoiceHtml01.json) | 5 |  |
| [שמירת עבודת הפקה חדשה](screenshots/erpInvoiceJobNew.png) | [JSON](helpers/erpInvoiceJobNew.json) | 7 |  |
| [הקצאת מספר ושמירת עבודה](screenshots/erpInvoiceNewNum.png) | [JSON](helpers/erpInvoiceNewNum.json) | 6 | [קריאת מספור שכבר הוקצה](helpers/erpInvoiceNums01.json) · [בדיקת תכנית מספור מסמך](helpers/erpInvoicePlan01.json) · [שמירת עבודת הפקה חדשה](helpers/erpInvoiceJobNew.json) |
| [קריאת מספור שכבר הוקצה](screenshots/erpInvoiceNums01.png) | [JSON](helpers/erpInvoiceNums01.json) | 4 |  |
| [איתור הזמנה למסמך](screenshots/erpInvoiceOrder1.png) | [JSON](helpers/erpInvoiceOrder1.json) | 4 |  |
| [בדיקת תכנית מספור מסמך](screenshots/erpInvoicePlan01.png) | [JSON](helpers/erpInvoicePlan01.json) | 5 |  |
| [עיבוד מסמך אחד תחת נעילה](screenshots/erpInvoiceProcess.png) | [JSON](helpers/erpInvoiceProcess.json) | 7 | [שחזור סיום מסמך שכבר הופק](helpers/erpInvoiceReDone.json) · [אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) · [הפקת חשבונית שמירה ומשלוח](helpers/erpInvoiceRun001.json) · [שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) |
| [אימות והעברת חשבונית לתור](screenshots/erpInvoiceQueue01.png) | [JSON](helpers/erpInvoiceQueue01.json) | 6 | [קריאת מקורות ופרטי מס לחשבונית](helpers/erpInvoiceContext.json) · [אימות מסמך ועסקה לפני הפקה](helpers/erpInvoiceCheck1.json) |
| [אימות חשבונית תחת נעילת כתיבה](screenshots/erpInvoiceQueueW.png) | [JSON](helpers/erpInvoiceQueueW.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [אימות והעברת חשבונית לתור](helpers/erpInvoiceQueue01.json) · [רישום תקלה וניסיון חוזר לחשבונית](helpers/erpInvoiceError1.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [שחזור סיום מסמך שכבר הופק](screenshots/erpInvoiceReDone.png) | [JSON](helpers/erpInvoiceReDone.json) | 5 | [סיום עבודה בלי איפוס מספור](helpers/erpInvoiceDone01.json) |
| [שחזור או הקצאת עבודת חשבונית](screenshots/erpInvoiceReserve.png) | [JSON](helpers/erpInvoiceReserve.json) | 7 | [הקצאת מספר ושמירת עבודה](helpers/erpInvoiceNewNum.json) |
| [בחירת מסירה של חשבונית בחנות או בדואר](screenshots/erpInvoiceRoute1.png) | [JSON](helpers/erpInvoiceRoute1.json) | 4 | [משלוח חשבונית עמיד לניסיון חוזר](helpers/erpInvoiceEmail1.json) |
| [הפקת חשבונית שמירה ומשלוח](screenshots/erpInvoiceRun001.png) | [JSON](helpers/erpInvoiceRun001.json) | 7 | [פתיחת ניסיון להפקת חשבונית](helpers/erpInvoiceBegin1.json) · [שמירה עמידה של חשבונית בדרייב](helpers/erpInvoiceDrive1.json) · [בחירת מסירה של חשבונית בחנות או בדואר](helpers/erpInvoiceRoute1.json) · [סיום חשבונית אחרי שמירה ומשלוח](helpers/erpInvoiceFinal1.json) · [שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) · [שמירת כשל ופינוי שיוך סופי](helpers/erpInvoiceFault1.json) |
| [בחירת חשבונית אחת מהתור](screenshots/erpInvoiceSelect.png) | [JSON](helpers/erpInvoiceSelect.json) | 7 | [עיבוד מסמך אחד תחת נעילה](helpers/erpInvoiceProcess.json) |
| [שליחת טיוטה ובירור תוצאה](screenshots/erpInvoiceSend01.png) | [JSON](helpers/erpInvoiceSend01.json) | 7 | [בירור חשבונית בנשלחו](helpers/erpInvoiceSentQ1.json) |
| [בירור חשבונית בנשלחו](screenshots/erpInvoiceSentQ1.png) | [JSON](helpers/erpInvoiceSentQ1.json) | 5 | [בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) |
| [העלאת תוכן ואימות מסמך](screenshots/erpInvoiceUpload1.png) | [JSON](helpers/erpInvoiceUpload1.json) | 7 | [עיצוב מסמך וקובץ HTML](helpers/erpInvoiceHtml01.json) · [אימות תוכן מול קובץ שנשמר](helpers/erpInvoiceDigest.json) |
| [ניתוב חיפוש למקורות העסק](screenshots/erpKnowledgeTool.png) | [JSON](helpers/erpKnowledgeTool.json) | 5 | [חיפוש במדיניות העסק](helpers/erpPolicySearch1.json) · [חיפוש מוצר לפי שאלה או מזהה](helpers/erpProductLookup.json) |
| [קליטת ליד חדש ובדיקת כפילות](screenshots/erpLeadScan0001.png) | [JSON](helpers/erpLeadScan0001.json) | 7 | [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [קליטת לידים בכותר יחיד ושחזור תור](screenshots/erpLeadWriter01.png) | [JSON](helpers/erpLeadWriter01.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [קליטת ליד חדש ובדיקת כפילות](helpers/erpLeadScan0001.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [חישוב דוח כספי לבעלים](screenshots/erpManagerReport.png) | [JSON](helpers/erpManagerReport.json) | 6 |  |
| [שחזור טיוטת אישור הזמנה](screenshots/erpOrderDraft01.png) | [JSON](helpers/erpOrderDraft01.json) | 6 | [יצירת טיוטת אישור הזמנה](helpers/erpOrderDraftN1.json) |
| [יצירת טיוטת אישור הזמנה](screenshots/erpOrderDraftN1.png) | [JSON](helpers/erpOrderDraftN1.json) | 5 |  |
| [משלוח אישור הזמנה ללא כפילות](screenshots/erpOrderEmail01.png) | [JSON](helpers/erpOrderEmail01.json) | 7 | [שחזור טיוטת אישור הזמנה](helpers/erpOrderDraft01.json) · [שליחת אותו אישור הזמנה](helpers/erpOrderSend001.json) |
| [שליחת אותו אישור הזמנה](screenshots/erpOrderSend001.png) | [JSON](helpers/erpOrderSend001.json) | 7 | [בירור אישור הזמנה בנשלחו](helpers/erpOrderSentQ01.json) |
| [בירור אישור הזמנה בנשלחו](screenshots/erpOrderSentQ01.png) | [JSON](helpers/erpOrderSentQ01.json) | 5 | [בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) |
| [בדיקת מלאי לפי מכירות או דוח לתקופה](screenshots/erpOwnerStock28.png) | [JSON](helpers/erpOwnerStock28.json) | 7 | [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [בחירת דוח חודשי או עסקאות בשעה האחרונה](helpers/erpOwnerWindow1.json) |
| [בחירת דוח חודשי או עסקאות בשעה האחרונה](screenshots/erpOwnerWindow1.png) | [JSON](helpers/erpOwnerWindow1.json) | 7 | [חישוב דוח כספי לבעלים](helpers/erpManagerReport.json) |
| [אישור תשלום וסנכרון מלאי](screenshots/erpPaidStock29.png) | [JSON](helpers/erpPaidStock29.json) | 5 | [תשלום דמו מאושר ללא סליקה](helpers/erpDemoPay0001.json) · [התאמת מלאי לעסקאות ולביטולים](helpers/erpStockSync29.json) |
| [זיהוי הזמנה לפי חשבונית מאומתת](screenshots/erpPhotoMatch26.png) | [JSON](helpers/erpPhotoMatch26.json) | 7 |  |
| [חיפוש במדיניות העסק](screenshots/erpPolicySearch1.png) | [JSON](helpers/erpPolicySearch1.json) | 5 |  |
| [חיפוש מוצר לפי שאלה או מזהה](screenshots/erpProductLookup.png) | [JSON](helpers/erpProductLookup.json) | 6 | [חיפוש סמנטי בקטלוג](helpers/erpCatalogRag001.json) |
| [קריאת צילום חשבונית • OpenAI](screenshots/erpReadPhoto27.png) | [JSON](helpers/erpReadPhoto27.json) | 4 |  |
| [שחרור נעילת כתיבה](screenshots/erpRelease000001.png) | [JSON](helpers/erpRelease000001.json) | 3 |  |
| [טיפול בתשובה עסקית מאומתת](screenshots/erpReplyCore001.png) | [JSON](helpers/erpReplyCore001.json) | 7 | [שיוך תשובה למשלוח מוכר בלבד](helpers/erpReplyMatch01.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [זיהוי תשובה ובקשת הסרה מפורשת](helpers/erpReplyPlan001.json) · [אישור תשובה וסימון טיפול](helpers/erpReplySave001.json) |
| [איתור תשובות פנייה בכל עמודי התור](screenshots/erpReplyInbox01.png) | [JSON](helpers/erpReplyInbox01.json) | 6 |  |
| [שמירת מצב תשובה ללא עדכון כפול](screenshots/erpReplyLeadSave.png) | [JSON](helpers/erpReplyLeadSave.json) | 4 | [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [שיוך תשובה למשלוח מוכר בלבד](screenshots/erpReplyMatch01.png) | [JSON](helpers/erpReplyMatch01.json) | 4 |  |
| [זיהוי תשובה ובקשת הסרה מפורשת](screenshots/erpReplyPlan001.png) | [JSON](helpers/erpReplyPlan001.json) | 5 |  |
| [אישור תשובה וסימון טיפול](screenshots/erpReplySave001.png) | [JSON](helpers/erpReplySave001.json) | 7 | [שמירת מצב תשובה ללא עדכון כפול](helpers/erpReplyLeadSave.json) · [החלטה אם לענות או לסיים טיפול](helpers/erpConv26ce4d1fDispatch.json) |
| [טיפול בתשובה בכותר יחיד](screenshots/erpReplyWriter01.png) | [JSON](helpers/erpReplyWriter01.json) | 7 | [תפיסת נעילת כתיבה](helpers/erpAcquire000001.json) · [טיפול בתשובה עסקית מאומתת](helpers/erpReplyCore001.json) · [שחרור נעילה והחזרת תוצאה](helpers/erpWriterFinish1.json) |
| [WF9 • בדיקת בעלים ודוח אורחים נפרד](screenshots/erpReportScope24.png) | [JSON](helpers/erpReportScope24.json) | 6 | [בדיקת מלאי לפי מכירות או דוח לתקופה](helpers/erpOwnerStock28.json) |
| [תקרת ניסיונות טכניים לפנייה](screenshots/erpSalesBegin01.png) | [JSON](helpers/erpSalesBegin01.json) | 7 | [הוצאת ניסיון תקול מהתור](helpers/erpSalesLeadFault.json) |
| [משלוח טיוטת פנייה ובירור תוצאה](screenshots/erpSalesConsume.png) | [JSON](helpers/erpSalesConsume.json) | 6 | [בירור פנייה בנשלחו](helpers/erpSalesSentQ01.json) |
| [סיום פנייה אחרי אישור מקור](screenshots/erpSalesDone001.png) | [JSON](helpers/erpSalesDone001.json) | 7 | [השלמת משלוח בלי דריסת ליד](helpers/erpSalesFinalize.json) · [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [שחזור טיוטה בלי צריכת מודל חוזרת](screenshots/erpSalesDraft01.png) | [JSON](helpers/erpSalesDraft01.json) | 5 | [AI Agent • מכירות](agents/SalesAgent.json) |
| [אימות טיוטת הפנייה לפני שליחה](screenshots/erpSalesDraftChk.png) | [JSON](helpers/erpSalesDraftChk.json) | 5 |  |
| [AI Agent • מכירות](screenshots/erpSalesDraftNew.png) | [JSON](agents/SalesAgent.json) | 7 |  |
| [השלמת משלוח בלי דריסת ליד](screenshots/erpSalesFinalize.png) | [JSON](helpers/erpSalesFinalize.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שמירת ליד אחרי אישור משלוח](helpers/erpSalesLeadSave.json) |
| [הוצאת ניסיון תקול מהתור](screenshots/erpSalesLeadFault.png) | [JSON](helpers/erpSalesLeadFault.json) | 5 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [שמירת ליד אחרי אישור משלוח](screenshots/erpSalesLeadSave.png) | [JSON](helpers/erpSalesLeadSave.json) | 4 | [שמירה עסקית יחידה תחת נעילה](helpers/erpApiPersist01.json) |
| [בחירת פנייה אחת בלי משלוח המוני](screenshots/erpSalesNew0001.png) | [JSON](helpers/erpSalesNew0001.json) | 5 | [שמירת זהות ניסיון פנייה](helpers/erpSalesReserve.json) |
| [שמירת זהות ניסיון פנייה](screenshots/erpSalesReserve.png) | [JSON](helpers/erpSalesReserve.json) | 6 |  |
| [פנייה יחידה עם שחזור עמיד](screenshots/erpSalesRun001.png) | [JSON](helpers/erpSalesRun001.json) | 7 | [אימות פנייה לפני צריכת מודל](helpers/erpSalesStart01.json) · [שחזור טיוטה בלי צריכת מודל חוזרת](helpers/erpSalesDraft01.json) · [שליחת פנייה מאומתת יחידה](helpers/erpSalesSend001.json) · [סיום פנייה אחרי אישור מקור](helpers/erpSalesDone001.json) |
| [בחירת ליד או חידוש פנייה קיימת](screenshots/erpSalesSelect1.png) | [JSON](helpers/erpSalesSelect1.json) | 6 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) · [בחירת פנייה אחת בלי משלוח המוני](helpers/erpSalesNew0001.json) |
| [שליחת פנייה מאומתת יחידה](screenshots/erpSalesSend001.png) | [JSON](helpers/erpSalesSend001.json) | 6 | [שער נמען וגרסה לפני משלוח](helpers/erpSalesSendGate.json) · [אימות טיוטת הפנייה לפני שליחה](helpers/erpSalesDraftChk.json) · [משלוח טיוטת פנייה ובירור תוצאה](helpers/erpSalesConsume.json) |
| [שער נמען וגרסה לפני משלוח](screenshots/erpSalesSendGate.png) | [JSON](helpers/erpSalesSendGate.json) | 7 | [איתור מזהה עסקי יחיד לפני כתיבה](helpers/erpApiFind0001.json) |
| [בירור פנייה בנשלחו](screenshots/erpSalesSentQ01.png) | [JSON](helpers/erpSalesSentQ01.json) | 5 | [בירור משלוח מדויק עם תשובות בשרשור](helpers/erpSentLookup01.json) |
| [אימות פנייה לפני צריכת מודל](screenshots/erpSalesStart01.png) | [JSON](helpers/erpSalesStart01.json) | 5 | [תקרת ניסיונות טכניים לפנייה](helpers/erpSalesBegin01.json) · [שער נמען וגרסה לפני משלוח](helpers/erpSalesSendGate.json) |
| [עימוד מועמדי משלוח לאסמכתה](screenshots/erpSentList0001.png) | [JSON](helpers/erpSentList0001.json) | 6 |  |
| [בירור משלוח מדויק עם תשובות בשרשור](screenshots/erpSentLookup01.png) | [JSON](helpers/erpSentLookup01.json) | 6 | [עימוד מועמדי משלוח לאסמכתה](helpers/erpSentList0001.json) · [אימות הודעת משלוח מקורית](helpers/erpSentMatch001.json) |
| [אימות הודעת משלוח מקורית](screenshots/erpSentMatch001.png) | [JSON](helpers/erpSentMatch001.json) | 5 |  |
| [AI Agent • שירות לקוחות](screenshots/erpServiceCore01.png) | [JSON](agents/ServiceAgent.json) | 7 | [ניתוב חיפוש למקורות העסק](helpers/erpKnowledgeTool.json) |
| [זיכרון הזמנה לפי שיחה פרטית](screenshots/erpServiceMem29.png) | [JSON](helpers/erpServiceMem29.json) | 7 | [שירות לקוחות • קריאת חשבונית או שאלה](helpers/erpVisionRoute26.json) |
| [שירות לקוחות • איתור מצב הזמנה או מענה הסוכן](screenshots/erpServiceOrder1.png) | [JSON](helpers/erpServiceOrder1.json) | 7 | [AI Agent • שירות לקוחות](agents/ServiceAgent.json) |
| [אימות תמונת מוצר לפני שליחה](screenshots/erpServicePhoto1.png) | [JSON](helpers/erpServicePhoto1.json) | 5 |  |
| [עדכון יתרה וזמינות תחת נעילה](screenshots/erpStockApply29.png) | [JSON](helpers/erpStockApply29.json) | 7 |  |
| [התאמת מלאי לעסקאות ולביטולים](screenshots/erpStockSync29.png) | [JSON](helpers/erpStockSync29.json) | 7 | [טעינת טבלה לחישוב דשבורד](helpers/erpApiDataset01.json) · [עדכון יתרה וזמינות תחת נעילה](helpers/erpStockApply29.json) |
| [שירות לקוחות • קריאת חשבונית או שאלה](screenshots/erpVisionRoute26.png) | [JSON](helpers/erpVisionRoute26.json) | 7 | [קריאת צילום חשבונית • OpenAI](helpers/erpReadPhoto27.json) · [קריאת צילום חשבונית • OpenAI](helpers/erpReadPhoto27.json) · [זיהוי הזמנה לפי חשבונית מאומתת](helpers/erpPhotoMatch26.json) · [שירות לקוחות • איתור מצב הזמנה או מענה הסוכן](helpers/erpServiceOrder1.json) |
| [שחרור נעילה והחזרת תוצאה](screenshots/erpWriterFinish1.png) | [JSON](helpers/erpWriterFinish1.json) | 3 | [שחרור נעילת כתיבה](helpers/erpRelease000001.json) |
