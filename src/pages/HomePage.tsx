import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import {
  CATEGORY_TILES,
  formatINR,
  HERO_SLIDES,
  PRODUCTS,
} from '../data/catalog';
import { ProductCard } from '../components/ProductCard';
import { OptimizedImage } from '../components/OptimizedImage';
import { DropMarquee } from '../components/DropMarquee';
import { getThumbSrc, resolveMedia } from '../lib/media';
import { prefetchRoute } from '../lib/transitions';

export function HomePage() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<'init' | 'next' | 'prev'>('init');
  const [activeHotspot, setActiveHotspot] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const slide = HERO_SLIDES[slideIdx];
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller);

  // Quietly warm slide 2 & 3 images after initial hero LCP paint
  useEffect(() => {
    const warm = () => {
      for (const s of HERO_SLIDES.slice(1)) {
        const img = new Image();
        img.src = resolveMedia(s.image).smallAvif;
      }
    };
    const timer = window.setTimeout(warm, 1800);
    return () => window.clearTimeout(timer);
  }, []);

  const goTo = (nextIdx: number, dir: 'next' | 'prev') => {
    setActiveHotspot(null);
    setSlideDir(dir);
    setSlideIdx(nextIdx);
  };

  const goPrev = () => {
    goTo((slideIdx - 1 + HERO_SLIDES.length) % HERO_SLIDES.length, 'prev');
  };

  const goNext = () => {
    goTo((slideIdx + 1) % HERO_SLIDES.length, 'next');
  };

  const slideMedia = resolveMedia(slide.image);
  const slideAnimClass =
    slideDir === 'next'
      ? 'hero__img--next'
      : slideDir === 'prev'
        ? 'hero__img--prev'
        : '';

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
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 48) {
            if (delta < 0) goNext();
            else goPrev();
          }
          touchStartX.current = null;
        }}
      >
        <picture key={slide.id}>
          {slide.id === 'drop-01' && (
            <>
              <source
                media="(max-width: 767px)"
                type="image/avif"
                srcSet="/images/hero-drop-01-mobile-480w.avif 480w, /images/hero-drop-01-mobile.avif 820w"
                sizes="100vw"
              />
              <source
                media="(max-width: 767px)"
                type="image/webp"
                srcSet="/images/hero-drop-01-mobile-480w.webp 480w, /images/hero-drop-01-mobile.webp 820w"
                sizes="100vw"
              />
            </>
          )}
          <source
            type="image/avif"
            srcSet={slideMedia.avifSrcSet}
            sizes="100vw"
          />
          <img
            src={slideMedia.fallbackSrc}
            srcSet={slideMedia.webpSrcSet}
            sizes="100vw"
            width={slideMedia.width}
            height={slideMedia.height}
            alt={slide.title.replace('\n', ' ')}
            fetchPriority={slideIdx === 0 ? 'high' : 'auto'}
            loading="eager"
            decoding={slideIdx === 0 ? 'sync' : 'async'}
            className={`hero__img ${slide.theme !== 'orange' ? 'hero__img--promo' : ''} ${slideAnimClass}`}
          />
        </picture>

        <div className="hero__content" key={`content-${slide.id}`}>
          <p className="hero__eyebrow">{slide.eyebrow}</p>
          <h1 className="hero__title">{slide.title}</h1>
          <Link
            to={slide.ctaHref}
            className="hero__cta"
            onPointerEnter={() => prefetchRoute(slide.ctaHref)}
            onFocus={() => prefetchRoute(slide.ctaHref)}
          >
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
                    transition: 'transform 0.2s var(--ease-editorial)',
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
                  <img
                    src={getThumbSrc(spot.image)}
                    alt={spot.label}
                    width={48}
                    height={48}
                    decoding="async"
                  />
                  <div style={{ minInlineSize: 0 }}>
                    <div style={{ fontSize: 12, fontWeight: 700, lineHeight: 1.2 }}>
                      {spot.label}
                    </div>
                    <div
                      className="tabular"
                      style={{ fontSize: 12, fontWeight: 800, marginBlockStart: 2 }}
                    >
                      {formatINR(spot.price)}
                    </div>
                  </div>
                </Link>
              )}
            </div>
          );
        })}

        {/* Slide Controls + Editorial Progress Counter */}
        <div className="hero__nav" aria-label="Hero slide controls">
          <div className="hero__counter" aria-live="polite">
            <span className="tabular">
              0{slideIdx + 1} / 0{HERO_SLIDES.length}
            </span>
            <span className="hero__dots" role="tablist" aria-label="Choose slide">
              {HERO_SLIDES.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={i === slideIdx}
                  aria-label={`Slide ${i + 1}: ${s.title.replace('\n', ' ')}`}
                  className={`hero__seg ${i === slideIdx ? 'hero__seg--active' : ''}`}
                  onClick={() => goTo(i, i > slideIdx ? 'next' : 'prev')}
                />
              ))}
            </span>
          </div>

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
