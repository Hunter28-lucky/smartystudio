import { type CSSProperties, type MouseEvent, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, Heart, Plus } from 'lucide-react';
import { formatINR, Product } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { OptimizedImage } from './OptimizedImage';
import { navigateWithTransition, prefetchRoute } from '../lib/transitions';

interface ProductCardProps {
  product: Product;
  variant?: 'bestseller' | 'grid';
  showQuickAdd?: boolean;
  index?: number;
  reveal?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  variant = 'grid',
  showQuickAdd = true,
  index = 0,
  reveal = false,
  className = '',
}: ProductCardProps) {
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist, addToBag } = useStore();
  const [justAdded, setJustAdded] = useState(false);
  const mediaLinkRef = useRef<HTMLAnchorElement>(null);
  const wished = isWishlisted(product.slug);

  const handleQuickAdd = () => {
    addToBag({ productSlug: product.slug });
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  const handleProductClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithTransition(navigate, `/product/${product.slug}`, {
      productSlug: product.slug,
      sourceEl: mediaLinkRef.current,
    });
  };

  const handlePrefetch = () => prefetchRoute(`/product/${product.slug}`);

  return (
    <article
      className={`product-card ${className}`}
      style={{ '--i': index } as CSSProperties}
      {...(reveal ? { 'data-reveal': '' } : {})}
    >
      <div
        className={`product-card__media ${
          variant === 'bestseller' ? 'product-card__media--wide' : ''
        }`}
      >
        <Link
          ref={mediaLinkRef}
          to={`/product/${product.slug}`}
          aria-label={product.name}
          onClick={handleProductClick}
          onPointerEnter={handlePrefetch}
          onFocus={handlePrefetch}
        >
          <OptimizedImage
            src={product.cardImage}
            alt={product.name}
            sizes="(max-width: 767px) 48vw, 24vw"
            loading="lazy"
            decoding="async"
            className={`product-card__img ${
              product.cardObjectPosition === 'top' ? 'product-card__img--top' : ''
            }`}
          />
        </Link>
        <button
          type="button"
          className="product-card__wish"
          aria-pressed={wished}
          aria-label={
            wished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`
          }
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
          <Link
            to={`/product/${product.slug}`}
            className="product-card__name"
            onClick={handleProductClick}
            onPointerEnter={handlePrefetch}
            onFocus={handlePrefetch}
          >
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
            {justAdded ? (
              <Check size={14} strokeWidth={2.5} />
            ) : (
              <Plus size={15} strokeWidth={1.75} />
            )}
          </button>
        )}
      </div>
    </article>
  );
}
