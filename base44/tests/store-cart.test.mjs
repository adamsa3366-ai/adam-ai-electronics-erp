import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cartSummary,productImage} from '../src/lib/store-cart.mjs';
const products=[{fields:{ProductId:'BUG-1',Price:100.01,StockQuantity:10,InStock:true}},{fields:{ProductId:'BUG-2',Price:49.9,StockQuantity:2,InStock:true}}];
test('cart sums agorot and sends IDs and quantities only',()=>{const c=cartSummary(products,{'BUG-1':3,'BUG-2':2});assert.equal(c.grossAgorot,39983);assert.deepEqual(c.payloadLines,[{ProductId:'BUG-1',Quantity:3},{ProductId:'BUG-2',Quantity:2}]);});
test('cart rejects missing products, fractions, invalid stock and archived products',()=>{for(const quantities of [{'BUG-1':11},{'BUG-1':0},{'BUG-1':1.5},{'BUG-x':1}])assert.throws(()=>cartSummary(products,quantities));assert.throws(()=>cartSummary([{fields:{...products[0].fields,IsSynthetic:true}}],{'BUG-1':1}));});
test('source image requires HTTPS, product path and exact allowed host',()=>{assert.ok(productImage('https://cdn.bug.co.il/images/site/products/abc.webp'));for(const url of ['http://cdn.bug.co.il/images/site/products/abc.webp','https://cdn.bug.co.il.evil.com/images/site/products/abc.webp','https://example.com/x.png'])assert.equal(productImage(url),null);});
