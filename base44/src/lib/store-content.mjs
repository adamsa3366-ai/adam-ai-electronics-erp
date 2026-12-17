import { productImage } from './store-cart.mjs';

export const categories = [
  {slug:'laptops',name:'מחשבים ניידים',line:'ללימודים, לעבודה וליצירה'},
  {slug:'smartphones',name:'טלפונים חכמים',line:'הדגם שמתאים לקצב שלכם'},
  {slug:'headphones',name:'אוזניות',line:'למוזיקה, שיחות וריכוז'},
  {slug:'monitors',name:'מסכי מחשב',line:'יותר מקום לעבוד ולשחק'},
  {slug:'televisions',name:'טלוויזיות',line:'סרטים, ספורט וגיימינג בסלון'},
];

export function categoryBySlug(slug) {
  return categories.find(category => category.slug === slug);
}

export function catalogRecords(result) {
  return (result.records ?? []).filter(({fields}) =>
    !fields.IsSynthetic && fields.ProductId && fields.Name && productImage(fields.ImagePath));
}

export function galleryPhotos(product, entry) {
  const primary = productImage(product.ImagePath);
  const sourced = entry?.primaryKey && primary?.toLowerCase().includes(entry.primaryKey)
    ? entry.photos.filter(url=>productImage(url) || explicitSupplement(url))
    : [];
  return [...new Set(sourced.length ? sourced : [primary].filter(Boolean))];
}

function explicitSupplement(url) {
  return /^https:\/\/(?:1pc\.co\.il\/media\/catalog\/v1\/[a-f0-9]{64}\.webp|brain-images-ssl\.cdn\.dixons\.com\/8\/9\/10306598\/l_10306598_01[0-2]\.jpg|yourshoppy\.com\/wp-content\/uploads\/2026\/12\/ASUS-Wired-Headset-EH100-[13]\.webp)$/i.test(url);
}

export function productSource(value) {
  const source = String(value ?? '').split('; ').at(-1);
  return /^https:\/\/(?:www\.)?bug\.co\.il\/[^\s]+$/i.test(source) ? source : null;
}

export function specificationRows(text) {
  return String(text ?? '').split(/\r?\n/).map(line=>line.trim())
    .filter(line=>line && !line.startsWith('מקור:')).map(line=>{
      const separator=line.indexOf(':');
      return separator > 0
        ? {key:line.slice(0,separator),value:line.slice(separator+1).trim()}
        : {key:'פרט',value:line};
    });
}

export function productName(value) {
  return String(value ?? '').replace(/&(?:#34|quot);/g,'"').replace(/&amp;/g,'&');
}

export function productDisplayName(product) {
  const name = productName(product.Name).trim();
  const brand = productName(product.Brand).trim();
  return brand && name.endsWith(' '+brand) ? name.slice(0,-brand.length).trim() : name;
}
