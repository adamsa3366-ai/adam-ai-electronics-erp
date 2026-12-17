import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { Package, Search } from 'lucide-react';
import { categories, productName } from '@/lib/store-content.mjs';
import { RequestError } from '@/components/erp/ErpShared';
import ProductCard from './ProductCard';

export default function CollectionPage({result,records,category}) {
  const [query,setQuery] = useState('');
  const [sort,setSort] = useState('name');
  const [limit,setLimit] = useState(24);
  if (!result.ok) return <div className="aai-container aai-page"><RequestError result={result}/></div>;
  const token = query.trim().toLocaleLowerCase('he-IL');
  const collection = records.filter(({fields:f})=>!category || f.Category === category.name);
  const matching = collection.filter(({fields:f})=>
    `${productName(f.Name)} ${f.Brand ?? ''} ${f.ProductId} ${f.SpecificationText ?? ''}`.toLocaleLowerCase('he-IL').includes(token));
  matching.sort((a,b)=>sort === 'low' ? Number(a.fields.Price)-Number(b.fields.Price)
    : sort === 'high' ? Number(b.fields.Price)-Number(a.fields.Price)
    : productName(a.fields.Name).localeCompare(productName(b.fields.Name),'he'));
  return <div className="aai-container aai-page">
    <nav className="aai-breadcrumb" aria-label="מיקום בעמוד"><Link to="/">בית</Link><span aria-hidden="true">/</span>
      {category ? <><Link to="/store">החנות</Link><span aria-hidden="true">/</span><span aria-current="page">{category.name}</span></> : <span aria-current="page">החנות</span>}</nav>
    <header className="aai-collection-header"><h1>{category?.name ?? 'כל המוצרים'}</h1>
      <p>{category?.line ?? 'חפשו דגם, השוו מחירים ועיינו במפרט.'}</p></header>
    <nav className="aai-filters" aria-label="קטגוריות">
      <Link to="/store" activeOptions={{exact:true}} activeProps={{'aria-current':'page'}}>כל המוצרים</Link>
      {categories.map(c=><Link key={c.slug} to="/store/category/$slug" params={{slug:c.slug}} activeProps={{'aria-current':'page'}}>{c.name}</Link>)}
    </nav>
    <div className="aai-search-bar">
      <label className="aai-search"><Search size={19}/><input type="search" aria-label="חיפוש מוצרים" placeholder="חיפוש לפי שם, מותג או דגם" value={query} onChange={e=>{setQuery(e.target.value);setLimit(24);}}/></label>
      <label className="aai-sort"><span>מיון</span><select value={sort} onChange={e=>{setSort(e.target.value);setLimit(24);}}><option value="name">לפי שם</option><option value="low">מחיר עולה</option><option value="high">מחיר יורד</option></select></label>
    </div>
    <p className="aai-results" role="status">{matching.length===1?'מוצר אחד':`${matching.length} מוצרים`}{result.mode==='preview'?' · תצוגה לקריאה בלבד':''}</p>
    {matching.length ? <div className="aai-product-grid">{matching.slice(0,limit).map(({fields})=><ProductCard key={fields.ProductId} product={fields}/>)}</div>
      : <div className="aai-empty"><Package size={34}/><h2>לא נמצאו מוצרים</h2><p>אפשר לחפש שם קצר יותר או לבחור קטגוריה אחרת.</p></div>}
    {matching.length > limit && <button className="aai-cta aai-cta-outline aai-more" onClick={()=>setLimit(limit+24)}>הצגת מוצרים נוספים</button>}
  </div>;
}
