import { Link } from '@tanstack/react-router';
import { ArrowLeft, ArrowUpLeft } from 'lucide-react';
import { catalogRecords } from '@/lib/store-content.mjs';
import CategoryTiles from './CategoryTiles';
import ProductCard from './ProductCard';

const highlights = ['BUG-111925','BUG-112698','BUG-112823','BUG-112699'];

export default function HomePage({result}) {
  const records = catalogRecords(result);
  const featured = highlights.map(id=>records.find(row=>row.fields.ProductId===id)).filter(Boolean);
  return <>
    <div className="aai-home-hero">
      <img src="/brand/hero.webp" alt="" width="1536" height="1024" fetchPriority="high" />
      <div className="aai-container aai-hero-inner">
        <div className="aai-hero-copy">
          <h1>טכנולוגיה<br/>לכל יום.</h1>
          <p>מחשבים, טלפונים, מסכים ואוזניות במקום אחד. מצאו את הדגם שמתאים לכם.</p>
          <Link to="/store" className="aai-cta aai-cta-light">לכל המוצרים <ArrowLeft size={19}/></Link>
        </div>
      </div>
    </div>
    <div className="aai-container aai-home-content">
      <section aria-labelledby="home-categories">
        <div className="aai-section-heading"><h2 id="home-categories">קנייה לפי קטגוריה</h2></div>
        <CategoryTiles records={records}/>
      </section>
      {!!featured.length && <section aria-labelledby="home-featured">
        <div className="aai-section-heading"><h2 id="home-featured">מוצרים נבחרים</h2>
          <Link to="/store" className="aai-inline-link">כל המוצרים <ArrowUpLeft size={17}/></Link></div>
        <div className="aai-product-grid">{featured.map(({fields})=><ProductCard key={fields.ProductId} product={fields}/>)}</div>
      </section>}
    </div>
  </>;
}
