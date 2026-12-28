import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Heart, Plus } from 'lucide-react';
import { formatINR, Product } from '../data/catalog';
import { useStore } from '../context/StoreContext';

interface ProductCardProps {
  product: Product;
  variant?: 'bestseller' | 'grid';
  showQuickAdd?: boolean;
}

export function ProductCard({
  product,
  variant = 'grid',
  showQuickAdd = true,
}: ProductCardProps) {
  const { isWishlisted, toggleWishlist, addToBag } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const wished = isWishlisted(product.slug);

  const handleQuickAdd = () => {
    addToBag({ productSlug: product.slug });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <article className="product-card">
      <div
        className={`product-card__media ${
          variant === 'bestseller' ? 'product-card__media--wide' : ''
        }`}
      >
        <Link to={`/product/${product.slug}`} aria-label={product.name}>
          <img
            src={product.cardImage}
            alt={product.name}
            loading="lazy"
            className={`product-card__img ${
              product.cardObjectPosition === 'top' ? 'product-card__img--top' : ''
            }`}
          />
        </Link>
        <button
          type="button"
          className="product-card__wish"
          aria-pressed={wished}
          aria-label={wished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`}
          onClick={() => toggleWishlist(product.slug)}
        >
          <Heart
            size={19}
            strokeWidth={1.75}
            fill={wished ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="product-card__info">
        <div className="product-card__meta">
          <Link to={`/product/${product.slug}`} className="product-card__name">
            {product.name}
          </Link>
          <span className="product-card__price tabular">{formatINR(product.price)}</span>
        </div>

        {showQuickAdd && (
          <button
            type="button"
            className={`product-card__add ${justAdded ? 'product-card__add--added' : ''}`}
            aria-label={`Add ${product.name} to bag`}
            onClick={handleQuickAdd}
          >
            {justAdded ? <Check size={14} strokeWidth={2.5} /> : <Plus size={15} strokeWidth={1.75} />}
          </button>
        )}
      </div>
    </article>
  );
}
