export const DEMO_CARD={number:'4242424242424242',expiry:'12/30',cvv:'123'};
export function validateDemoCard(card){return String(card.number??'').replaceAll(' ','')===DEMO_CARD.number&&card.expiry===DEMO_CARD.expiry&&card.cvv===DEMO_CARD.cvv;}
export function demoPayload(customerId,lines,payer){
  if(!customerId||!lines.length||!payer.name.trim()||payer.address.trim().length<5)throw new Error('יש להשלים לקוח, שם משלם וכתובת למשלוח.');
  return {CustomerId:customerId,Lines:lines.map(({ProductId,Quantity})=>({ProductId,Quantity})),Notes:'רכישה בקופת הדמו של Adam AI Electronics',Checkout:{PayerName:payer.name.trim(),PayerEmail:'owner@example.invalid',ShippingAddress:payer.address.trim(),DemoConsent:true}};
}
