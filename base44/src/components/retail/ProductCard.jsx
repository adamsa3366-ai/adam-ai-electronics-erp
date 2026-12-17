import { Link } from '@tanstack/react-router';
import { ArrowUpLeft } from 'lucide-react';
import { Image } from '@/components/ui/image';
import { money } from '@/lib/erp-model';
import { productImage } from '@/lib/store-cart.mjs';
import { productDisplayName } from '@/lib/store-content.mjs';

export default function ProductCard({product}) {
  const name = productDisplayName(product);
  return <article className="aai-product-card">
    <Link to="/store/product/$productId" params={{productId:product.ProductId}} className="aai-card-link">
      <div className="aai-card-media"><Image src={productImage(product.ImagePath)} alt="" loading="lazy" fittingType="fit"/></div>
      <div className="aai-card-copy">
        <span className="aai-card-brand" dir="auto">{product.Brand}</span>
        <h3 dir="auto">{name}</h3>
        <div className="aai-card-bottom">
          <strong>{money(product.Price)}</strong>
          <span className="aai-card-arrow" aria-hidden="true"><ArrowUpLeft size={17}/></span>
        </div>
      </div>
    </Link>
  </article>;
}
