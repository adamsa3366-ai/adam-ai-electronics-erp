import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowUpLeft, ShoppingBag } from 'lucide-react';
import { displayDate, money } from '@/lib/erp-model';
import { categories, galleryPhotos, productDisplayName, productName, productSource, specificationRows } from '@/lib/store-content.mjs';
import galleries from '@/data/product-galleries.json';
import ProductGallery from './ProductGallery';
import ProductCard from './ProductCard';
import { useCart } from './cart-context';

export default function ProductPage({product, records, result}) {
  const cart = useCart();
  const [added,setAdded] = useState(false);
  const category = categories.find(item=>item.name===product.Category);
  const name = productName(product.Name);
  const gallery = galleries[product.ProductId];
  const photos = galleryPhotos(product,gallery);
  const source = productSource(product.DataOrigin);
  const specs = specificationRows(product.SpecificationText);
  const available = product.InStock && Number(product.StockQuantity)>0;
  const canAdd = available && result.mode==='live' && result.writesEnabled!==false && (cart.quantities[product.ProductId] ?? 0)<Number(product.StockQuantity);
  const related = records.filter(({fields})=>fields.Category===product.Category && fields.ProductId!==product.ProductId).slice(0,4);
  return <div className="aai-container aai-page">
    <nav className="aai-breadcrumb" aria-label="מיקום בעמוד"><Link to="/">בית</Link><span aria-hidden="true">/</span><Link to="/store">החנות</Link>
      {category && <><span aria-hidden="true">/</span><Link to="/store/category/$slug" params={{slug:category.slug}}>{category.name}</Link></>}
      <span aria-hidden="true">/</span><span aria-current="page">פרטי מוצר</span>
    </nav>
    <div className="aai-product-detail">
      <div>
        <ProductGallery name={name} photos={photos}/>
        {gallery?.additionalSource && photos.length > 1 && <p className="aai-product-date">תמונות נוספות מאתר <a href={gallery.additionalSource.source} target="_blank" rel="noreferrer">{gallery.additionalSource.label}</a></p>}
      </div>
      <div className="aai-product-info">
        <div className="aai-product-heading">
          <p className="aai-product-brand" dir="auto">{product.Brand}</p>
          <h1 dir="auto">{productDisplayName(product)}</h1>
          <p className="aai-sku"><bdi>{product.ProductId}</bdi></p>
        </div>
        <div className="aai-purchase">
          <div className="aai-price-block"><strong>{money(product.Price)}</strong><span>כולל מע״מ</span></div>
          <p className={available ? 'aai-stock-yes' : 'aai-stock-no'}>{available ? 'זמין במלאי ההדגמה' : 'אזל ממלאי ההדגמה'}</p>
          <button className="aai-cta aai-cta-solid" disabled={!canAdd} onClick={()=>{cart.change(product,1);setAdded(true);}}><ShoppingBag size={19}/> הוספה לסל</button>
          {added && <p className="aai-added" role="status">המוצר נוסף לסל. <Link to="/store/cart">מעבר לסל</Link></p>}
          <p className="aai-product-date">מחיר מקור מתאריך {displayDate(product.PriceDate)}{source && <> · <a href={source} target="_blank" rel="noreferrer">עמוד המוצר ב־BUG <ArrowUpLeft size={14}/></a></>}</p>
        </div>
      </div>
    </div>
    <section className="aai-specs" aria-labelledby="product-specs">
      <h2 id="product-specs">מפרט טכני</h2>
      {specs.length ? <dl>{specs.map(({key,value},i)=><div key={`${key}-${i}`}><dt>{key}</dt><dd dir="auto">{value}</dd></div>)}</dl>
        : <p>{product.Description ?? 'המפרט זמין בעמוד המקור.'}</p>}
    </section>
    {!!related.length && <section className="aai-related" aria-labelledby="related-products"><div className="aai-section-heading"><h2 id="related-products">עוד בקטגוריה</h2></div>
      <div className="aai-product-grid">{related.map(({fields})=><ProductCard key={fields.ProductId} product={fields}/>)}</div></section>}
  </div>;
}
