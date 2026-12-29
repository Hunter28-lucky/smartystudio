import { type CSSProperties, type MouseEvent, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatINR, getProductBySlug } from '../data/catalog';
import { OptimizedImage } from './OptimizedImage';
import { navigateWithTransition, prefetchRoute } from '../lib/transitions';

interface ShowcaseSlide {
  id: string;
  badge: string;
  watermark: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; to: string };
  secondaryCta: { label: string; to: string };
  theme: 'orange' | 'blue' | 'cream';
  featuredSlugs: [
    { slug: string; tag: string; imageOverride?: string },
    { slug: string; tag: string; imageOverride?: string },
    { slug: string; tag: string; imageOverride?: string },
  ];
}

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    id: 'drop-01',
    badge: 'New in · Real stock drop',
    watermark: 'DROP 01',
    title: 'The weekly\ndrop.',
    subtitle:
      'Demon Slayer & Dragon Ball figures, AMOLED smartwatches, wireless audio & streetwear — stocked and ready to ship.',
    primaryCta: { label: 'Shop new in', to: '/new-in' },
    secondaryCta: { label: 'Explore figures', to: '/anime' },
    theme: 'orange',
    featuredSlugs: [
      { slug: 'tanjiro-leap-figure', tag: '01 · Anime' },
      { slug: 'pro-wireless-earbuds', tag: '02 · Audio' },
      { slug: 'watch-x-dual-band', tag: '03 · Watch' },
    ],
  },
  {
    id: 'drop-02',
    badge: 'Tech · Audio & creators',
    watermark: 'AUDIO',
    title: 'Sound\n& gear.',
    subtitle:
      'Over-ear studio headphones, Hi-Res TWS earbuds, creator lavalier mics, and smartwatches built for daily rotation.',
    primaryCta: { label: 'Shop tech', to: '/tech' },
    secondaryCta: { label: 'View watches', to: '/tech' },
    theme: 'blue',
    featuredSlugs: [
      { slug: 'over-ear-studio-max', tag: '01 · Studio', imageOverride: '/images/cat-tech.webp' },
      { slug: 'q8-wireless-lavalier-mic', tag: '02 · Mic' },
      { slug: 'bullets-z2-enc-neckband', tag: '03 · Bass' },
    ],
  },
  {
    id: 'drop-03',
    badge: 'Anime · Collector figures',
    watermark: 'ANIME',
    title: 'Anime\nclub.',
    subtitle:
      'Painted PVC shelf centerpieces from Demon Slayer and Dragon Ball — double-boxed for safe nationwide transit.',
    primaryCta: { label: 'Shop anime', to: '/anime' },
    secondaryCta: { label: 'All figures', to: '/toys' },
    theme: 'cream',
    featuredSlugs: [
      { slug: 'goku-ui-aura-figure', tag: '01 · Aura' },
      { slug: 'ssj-blue-gogeta-figure', tag: '02 · Fusion' },
      { slug: 'zenitsu-agatsuma-figure', tag: '03 · Thunder' },
    ],
  },
];

export function HeroShowcase() {
  const navigate = useNavigate();
  const [slideIdx, setSlideIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const slide = SHOWCASE_SLIDES[slideIdx];
  const products = slide.featuredSlugs
    .map((entry) => {
      const p = getProductBySlug(entry.slug);
      return p ? { product: p, tag: entry.tag, imageOverride: entry.imageOverride } : null;
    })
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  const goPrev = () =>
    setSlideIdx((prev) => (prev - 1 + SHOWCASE_SLIDES.length) % SHOWCASE_SLIDES.length);
  const goNext = () => setSlideIdx((prev) => (prev + 1) % SHOWCASE_SLIDES.length);

  const handleCardClick = (e: MouseEvent<HTMLAnchorElement>, slug: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    navigateWithTransition(navigate, `/product/${slug}`, {
      productSlug: slug,
      sourceEl: e.currentTarget,
    });
  };

  return (
    <section
      className={`hero-stage ${
        slide.theme === 'blue'
          ? 'hero-stage--blue'
          : slide.theme === 'cream'
            ? 'hero-stage--cream'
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
      {/* Oversized outline typography for campaign energy */}
      <span className="hero-stage__watermark" aria-hidden="true">
        {slide.watermark}
      </span>

      <div className="hero-stage__inner">
        {/* Left Editorial Column */}
        <div className="hero-copy hero-copy--anim" key={`copy-${slide.id}`}>
          <span className="hero-copy__badge">
            <span className="hero-copy__dot" aria-hidden="true" />
            <span>{slide.badge}</span>
          </span>

          <h1 className="hero-copy__title">{slide.title}</h1>
          <p className="hero-copy__sub">{slide.subtitle}</p>

          <div className="hero-copy__actions">
            <Link
              to={slide.primaryCta.to}
              className="hero-btn-primary"
              onPointerEnter={() => prefetchRoute(slide.primaryCta.to)}
              onFocus={() => prefetchRoute(slide.primaryCta.to)}
            >
              <span>{slide.primaryCta.label}</span>
              <ArrowUpRight size={15} strokeWidth={2.3} aria-hidden="true" />
            </Link>

            <Link
              to={slide.secondaryCta.to}
              className="hero-btn-secondary"
              onPointerEnter={() => prefetchRoute(slide.secondaryCta.to)}
              onFocus={() => prefetchRoute(slide.secondaryCta.to)}
            >
              <span>{slide.secondaryCta.label}</span>
              <ArrowUpRight size={14} strokeWidth={2.1} aria-hidden="true" />
            </Link>
          </div>

          <div className="hero-copy__foot">
            <div className="hero-stats">
              <span>
                <strong className="tabular">22</strong>Items live
              </span>
              <span>
                <strong className="tabular">24h</strong>Dispatch
              </span>
              <span>
                <strong>COD</strong>Available
              </span>
            </div>

            <div className="hero-controls" aria-label="Hero slide controls">
              <div className="hero-controls__counter" aria-live="polite">
                <span className="tabular">
                  0{slideIdx + 1} / 0{SHOWCASE_SLIDES.length}
                </span>
                <span className="hero__dots" role="tablist" aria-label="Choose slide">
                  {SHOWCASE_SLIDES.map((s, i) => (
                    <button
                      key={s.id}
                      type="button"
                      role="tab"
                      aria-selected={i === slideIdx}
                      aria-label={`Slide ${i + 1}: ${s.title.replace('\n', ' ')}`}
                      className={`hero__seg ${i === slideIdx ? 'hero__seg--active' : ''}`}
                      onClick={() => setSlideIdx(i)}
                    />
                  ))}
                </span>
              </div>

              <button
                type="button"
                className="hero-controls__btn"
                aria-label="Previous drop"
                onClick={goPrev}
              >
                <ChevronLeft size={16} strokeWidth={2.1} />
              </button>
              <button
                type="button"
                className="hero-controls__btn"
                aria-label="Next drop"
                onClick={goNext}
              >
                <ChevronRight size={16} strokeWidth={2.1} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Editorial 3-Card Real Product Showcase Bento */}
        <div className="hero-bento" key={`bento-${slide.id}`}>
          {products.map(({ product, tag, imageOverride }, idx) => {
            const isLead = idx === 0;
            return (
              <Link
                key={product.id}
                to={`/product/${product.slug}`}
                className={`hero-bento__card ${isLead ? 'hero-bento__card--lead' : ''}`}
                style={{ '--i': idx } as CSSProperties}
                aria-label={`${product.name} — ${formatINR(product.price)}`}
                onClick={(e) => handleCardClick(e, product.slug)}
                onPointerEnter={() => prefetchRoute(`/product/${product.slug}`)}
                onFocus={() => prefetchRoute(`/product/${product.slug}`)}
              >
                <OptimizedImage
                  src={imageOverride ?? product.cardImage}
                  alt={product.name}
                  sizes={
                    isLead
                      ? '(max-width: 767px) 58vw, 34vw'
                      : '(max-width: 767px) 40vw, 24vw'
                  }
                  loading="eager"
                  decoding={isLead && slideIdx === 0 ? 'sync' : 'async'}
                  fetchPriority={isLead && slideIdx === 0 ? 'high' : undefined}
                  className="hero-bento__img"
                />

                <span className="hero-bento__idx">{tag}</span>

                <div className="hero-bento__meta">
                  <div style={{ minInlineSize: 0 }}>
                    <span className="hero-bento__label">{product.name}</span>
                    <span className="hero-bento__price tabular">
                      {formatINR(product.price)}
                    </span>
                  </div>
                  <span className="hero-bento__arrow" aria-hidden="true">
                    <ArrowUpRight size={14} strokeWidth={2.3} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
