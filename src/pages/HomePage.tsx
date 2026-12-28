import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
  CATEGORY_TILES,
  formatINR,
  HERO_SLIDES,
  PRODUCTS,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);

  const slide = HERO_SLIDES[slideIdx];
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  const goPrev = () => {
    setActiveHotspot(null);
    setSlideIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNext = () => {
    setActiveHotspot(null);
    setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <main>
      {/* Full-Bleed Hero Banner */}
      <section
        className={`hero ${
          slide.theme === 'blue'
            ? 'hero--blue'
            : slide.theme === 'cream'
              ? 'hero--cream'
              : ''
        }`}
        aria-roledescription="carousel"
        aria-label="Featured drops"
      >
        <picture>
          {slide.id === 'drop-01' && (
            <source media="(max-width: 767px)" srcSet="/images/hero-drop-01-mobile.png" />
          )}
          <img
            src={slide.image}
            alt={slide.title.replace('\n', ' ')}
            fetchPriority="high"
            className={`hero__img ${slide.theme !== 'orange' ? 'hero__img--promo' : ''}`}
          />
        </picture>

        <div className="hero__content">
          <p className="hero__eyebrow">{slide.eyebrow}</p>
          <h1 className="hero__title">{slide.title}</h1>
          <Link to={slide.ctaHref} className="hero__cta">
            <span>{slide.ctaLabel}</span>
            <ArrowUpRight size={15} strokeWidth={2.2} aria-hidden="true" />
          </Link>
        </div>

        {/* Interactive product hotspots (Drop 01) */}
        {slide.hotspots?.map((spot) => {
          const isOpen = activeHotspot === spot.productSlug;
          return (
            <div
              key={spot.productSlug}
              style={{
                position: 'absolute',
                insetInlineStart: `${spot.xPercent}%`,
                insetBlockStart: `${spot.yPercent}%`,
                zIndex: 5,
              }}
            >
              <button
                type="button"
                className="hero__hotspot"
                aria-expanded={isOpen}
                aria-label={`Preview ${spot.label}`}
                onClick={() =>
                  setActiveHotspot((prev) =>
                    prev === spot.productSlug ? null : spot.productSlug
                  )
                }
              >
                <Plus
                  size={15}
                  strokeWidth={2.2}
                  style={{
                    transform: isOpen ? 'rotate(45deg)' : 'none',
                    transition: 'transform 0.16s ease',
                  }}
                />
              </button>

              {isOpen && (
                <Link
                  to={`/product/${spot.productSlug}`}
                  className="hero__hotspot-card"
                  style={{
                    insetInlineStart: spot.xPercent > 75 ? 'auto' : '50%',
                    insetInlineEnd: spot.xPercent > 75 ? '-12px' : 'auto',
                    transform: spot.xPercent > 75 ? 'none' : 'translateX(-50%)',
                  }}
                >
                  <img src={spot.image} alt={spot.label} />
                  <div style={{ minInlineSize: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>
                      {spot.label}
                    </div>
                    <div className="tabular" style={{ fontSize: 12, fontWeight: 800, marginBlockStart: 2 }}>
                      {formatINR(spot.price)}
                    </div>
                  </div>
                </Link>
              )}
            </div>
          );
        })}

        {/* Slide Controls */}
        <div className="hero__nav" aria-label="Hero slide controls">
          <button
            type="button"
            className="hero__nav-btn"
            aria-label="Previous drop"
            onClick={goPrev}
          >
            <ChevronLeft size={16} strokeWidth={2.1} />
          </button>
          <button
            type="button"
            className="hero__nav-btn"
            aria-label="Next drop"
            onClick={goNext}
          >
            <ChevronRight size={16} strokeWidth={2.1} />
          </button>
        </div>
      </section>

      {/* Shop by category — 5 equal tiles on desktop & mobile */}
      <section className="section" aria-labelledby="categories-heading">
        <div className="container">
          <div className="section__head">
            <h2 id="categories-heading" className="section__title">
              Shop by category
            </h2>
          </div>

          <div className="category-grid">
            {CATEGORY_TILES.map((tile) => (
              <Link key={tile.slug} to={`/${tile.slug}`} className="category-card">
                <div className="category-card__media">
                  <img
                    src={tile.image}
                    alt={tile.label}
                    style={{
                      objectPosition: tile.objectPosition === 'top' ? 'center top' : 'center',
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
          <div className="section__head">
            <h2 id="bestsellers-heading" className="section__title">
              Best sellers
            </h2>
            <Link to="/new-in" className="view-all-link">
              <span>View all</span>
              <ArrowUpRight size={14} strokeWidth={2.2} aria-hidden="true" />
            </Link>
          </div>

          <div className="product-grid">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="bestseller"
                showQuickAdd
              />
            ))}
          </div>
        </div>
      </section>

      {/* Dual Split Promo Banners */}
      <section className="promo-section" aria-label="Featured collections">
        <div className="container">
          <div className="promo-grid">
            <Link to="/tech" className="promo-card promo-card--blue">
              <img
                src="/images/promo-audio.png"
                alt="Silver over-ear headphones"
                loading="lazy"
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

            <Link to="/anime" className="promo-card promo-card--cream">
              <img
                src="/images/promo-anime.png"
                alt="Monochrome anime samurai ink art with crimson sun"
                loading="lazy"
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
