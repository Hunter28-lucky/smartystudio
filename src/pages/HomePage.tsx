import { type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORY_TILES, PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { OptimizedImage } from '../components/OptimizedImage';
import { DropMarquee } from '../components/DropMarquee';
import { HeroShowcase } from '../components/HeroShowcase';
import { prefetchRoute } from '../lib/transitions';

export function HomePage() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  return (
    <main>
      {/* Redesigned Editorial Split-Grid Hero Showcase */}
      <HeroShowcase />

      {/* Live Drop Marquee Strip */}
      <DropMarquee />

      {/* Shop by category — 5 equal tiles on desktop & mobile */}
      <section className="section" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="categories-heading" className="section__title">
              Shop by category
            </h2>
          </div>

          <div className="category-grid">
            {CATEGORY_TILES.map((tile, idx) => (
              <Link
                key={tile.slug}
                to={`/${tile.slug}`}
                className="category-card"
                style={{ '--i': idx } as CSSProperties}
                onPointerEnter={() => prefetchRoute(`/${tile.slug}`)}
                onFocus={() => prefetchRoute(`/${tile.slug}`)}
              >
                <div className="category-card__media">
                  <OptimizedImage
                    src={tile.image}
                    alt={tile.label}
                    sizes="(max-width: 767px) 19vw, 19vw"
                    loading="eager"
                    decoding="async"
                    style={{
                      objectPosition:
                        tile.objectPosition === 'top' ? 'center top' : 'center',
                    }}
                  />
                </div>
                <div className="category-card__row">
                  <span>{tile.label}</span>
                  <span className="category-card__arrow" aria-hidden="true">
                    <ArrowUpRight size={15} strokeWidth={1.9} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best sellers — 4-col desktop / 2-col mobile */}
      <section className="section" aria-labelledby="bestsellers-heading">
        <div className="container">
          <div className="section__head" data-reveal="">
            <h2 id="bestsellers-heading" className="section__title">
              Best sellers
            </h2>
            <Link
              to="/new-in"
              className="view-all-link"
              onPointerEnter={() => prefetchRoute('/new-in')}
              onFocus={() => prefetchRoute('/new-in')}
            >
              <span>View all</span>
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="product-grid">
            {bestSellers.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="bestseller"
                showQuickAdd
                index={idx}
                reveal
              />
            ))}
          </div>
        </div>
      </section>

      {/* Dual Split Promo Banners */}
      <section className="promo-section deferred-section" aria-label="Featured collections">
        <div className="container">
          <div className="promo-grid">
            <Link
              to="/tech"
              className="promo-card promo-card--blue"
              data-reveal=""
              style={{ '--i': 0 } as CSSProperties}
              onPointerEnter={() => prefetchRoute('/tech')}
              onFocus={() => prefetchRoute('/tech')}
            >
              <OptimizedImage
                src="/images/promo-audio.webp"
                alt="Silver over-ear headphones"
                sizes="(max-width: 767px) 100vw, 50vw"
                loading="lazy"
                decoding="async"
                className="promo-card__img"
              />
              <div className="promo-card__overlay">
                <h2 className="promo-card__title">
                  Audio
                  <br />
                  gear
                </h2>
                <span className="promo-card__link">
                  <span>Shop tech</span>
                  <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              to="/anime"
              className="promo-card promo-card--cream"
              data-reveal=""
              style={{ '--i': 1 } as CSSProperties}
              onPointerEnter={() => prefetchRoute('/anime')}
              onFocus={() => prefetchRoute('/anime')}
            >
              <OptimizedImage
                src="/images/promo-anime.webp"
                alt="Monochrome anime samurai ink art with crimson sun"
                sizes="(max-width: 767px) 100vw, 50vw"
                loading="lazy"
                decoding="async"
                className="promo-card__img"
              />
              <div className="promo-card__overlay">
                <h2 className="promo-card__title">
                  Anime
                  <br />
                  club
                </h2>
                <span className="promo-card__link">
                  <span>Shop anime</span>
                  <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
