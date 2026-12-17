import { Link } from '@tanstack/react-router';
import { ArrowUpLeft, Headphones, Laptop, Monitor, Smartphone, Tv } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { categories } from '@/lib/store-content.mjs';
import { productImage } from '@/lib/store-cart.mjs';

const icons = {laptops:Laptop,smartphones:Smartphone,headphones:Headphones,monitors:Monitor,televisions:Tv};

export default function CategoryTiles({records}) {
  return <div className="aai-category-grid">
    {categories.map(category=>{
      const matching = records.filter(({fields})=>fields.Category===category.name);
      const photo = productImage(matching[0]?.fields.ImagePath);
      const Icon = icons[category.slug];
      return <Link className="aai-category-tile" to="/store/category/$slug" params={{slug:category.slug}} key={category.slug}>
        <div className="aai-category-visual">
          {photo ? <Image src={photo} alt="" fittingType="fit" loading="lazy"/> : <Icon aria-hidden="true" size={42}/>}
        </div>
        <div className="aai-category-name"><strong>{category.name}</strong><ArrowUpLeft size={16} aria-hidden="true"/></div>
        {!!matching.length && <span>{matching.length} מוצרים</span>}
      </Link>;
    })}
  </div>;
}
