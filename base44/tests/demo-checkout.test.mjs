import {test} from 'node:test';
import assert from 'node:assert/strict';
import {DEMO_CARD,validateDemoCard,demoPayload} from '../src/lib/demo-checkout.mjs';
test('only the fixed demo card can submit simulated checkout',()=>{assert.equal(validateDemoCard(DEMO_CARD),true);assert.equal(validateDemoCard({...DEMO_CARD,number:'4111111111111111'}),false);assert.equal(validateDemoCard({...DEMO_CARD,cvv:'999'}),false);});
test('card details, prices and caller email cannot enter checkout API payload',()=>{const p=demoPayload('CUST-1',[{ProductId:'BUG-1',Quantity:2,Price:1}],{name:' אדם ',address:' כתובת דמו לבדיקה ',email:'external@example.com',...DEMO_CARD});assert.deepEqual(p.Lines,[{ProductId:'BUG-1',Quantity:2}]);assert.equal(p.Checkout.PayerEmail,'owner@example.invalid');for(const secret of ['4242424242424242','cvv','expiry','external@example.com','Price'])assert.ok(!JSON.stringify(p).includes(secret));});
test('incomplete payer details cannot create a checkout payload',()=>{assert.throws(()=>demoPayload('CUST-1',[{ProductId:'BUG-1',Quantity:1}],{name:'',address:'abcde'}));});
