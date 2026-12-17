import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {URL} from 'node:url';
import {catalogRecords, galleryPhotos} from '../src/lib/store-content.mjs';

const readJson = relative => JSON.parse(readFileSync(new URL(relative,import.meta.url),'utf8'));
const products = readJson('../../data/real-catalog/expanded-products.json').products;
const galleries = readJson('../src/data/product-galleries.json');
const verification = readJson('../../data/real-catalog/gallery-verification.json');

test('every current catalogue SKU renders multiple distinct verified source photos',()=>{
  const report = new Map(verification.records.map(record=>[record.id,record.pictures]));
  assert.equal(products.length,127);
  for (const product of products) {
    const photos = galleryPhotos(product,galleries[product.ProductId]);
    assert.ok(photos.length>=2 && photos.length<=7,product.ProductId);
    assert.equal(new Set(photos).size,photos.length,product.ProductId);
    assert.deepEqual(photos,report.get(product.ProductId).map(picture=>picture.url),product.ProductId);
  }
});

test('a changed primary photo cannot inherit a stale gallery for a different model',()=>{
  const [a,b] = products;
  assert.deepEqual(galleryPhotos({...a,ImagePath:b.ImagePath},galleries[a.ProductId]),[b.ImagePath]);
  assert.deepEqual(galleryPhotos(a,{...galleries[a.ProductId],photos:['https://not-a-source.example/img.jpg']}),[a.ImagePath]);
});

test('archived synthetic products and untrusted image URLs stay out of the store',()=>{
  const [product] = products;
  const records=[
    {fields:product},
    {fields:{...product,ProductId:'SYN',IsSynthetic:true}},
    {fields:{...product,ProductId:'EXTERNAL',ImagePath:'https://not-a-source.example/img.jpg'}},
  ];
  assert.deepEqual(catalogRecords({records}),[records[0]]);
});
