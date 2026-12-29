import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Heart, Plus, X } from 'lucide-react';
import { formatINR, getProductBySlug, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { OptimizedImage } from '../components/OptimizedImage';
import {
  closeDialogSmoothly,
  getActiveProductMorphSlug,
} from '../lib/transitions';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = slug ? getProductBySlug(slug) : undefined;
  const { addToBag, isWishlisted, toggleWishlist } = useStore();

  const [imgIdx, setImgIdx] = useState(0);
  const [hasSwapped, setHasSwapped] = useState(false);
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    product?.defaultColor
  );
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product?.defaultSize
  );
  const [pin, setPin] = useState('');
  const [pinStatus, setPinStatus] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const isMorphTarget = Boolean(slug && getActiveProductMorphSlug() === slug);
  const touchStartX = useRef<number | null>(null);
  const sizeGuideRef = useRef<HTMLDialogElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setImgIdx(0);
    setHasSwapped(false);
    setSelectedColor(product?.defaultColor);
    setSelectedSize(product?.defaultSize);
    setPin('');
    setPinStatus(null);
    window.scrollTo({ top: 0 });
    headingRef.current?.focus({ preventScroll: true });
  }, [slug, product?.defaultColor, product?.defaultSize]);

  if (!product) {
    return (
      <main className="container info-page">
        <h1 className="info-page__title">Product not found</h1>
        <p className="info-page__lead">
          That drop may have moved or sold out. Browse our latest releases below.
        </p>
        <Link to="/" className="cta-btn cta-btn--black" style={{ maxInlineSize: 240 }}>
          Back to store
        </Link>
      </main>
    );
  }

  const wished = isWishlisted(product.slug);
  const activeSlide = product.gallery[imgIdx] ?? product.gallery[0];
  const hasSizes = Boolean(product.sizes && product.sizes.length > 0);
  const hasSwatches = Boolean(product.swatches && product.swatches.length > 0);

  const related = PRODUCTS.filter((p) => p.slug !== product.slug).slice(0, 4);

  const selectSlide = (nextIdx: number) => {
    if (nextIdx !== imgIdx) {
      setHasSwapped(true);
      setImgIdx(nextIdx);
    }
  };

  const handleSelectSwatch = (label: string, swatchImg: string) => {
    setSelectedColor(label);
    const matchIdx = product.gallery.findIndex((g) => g.src === swatchImg);
    if (matchIdx >= 0) selectSlide(matchIdx);
  };

  const handleCheckPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = pin.trim();
    if (!/^[1-9][0-9]{5}$/.test(cleaned)) {
      setPinStatus({ ok: false, text: 'Enter a valid 6-digit Indian PIN code.' });
      return;
    }
    setPinStatus({
      ok: true,
      text: `Delivery to ${cleaned} in 3–5 business days · COD available.`,
    });
  };

  const handleAddToBag = () => {
    addToBag({
      productSlug: product.slug,
      color: selectedColor,
      size: selectedSize,
    });
  };

  return (
    <main className="pdp">
      <div className="pdp__grid">
        {/* Gallery */}
        <div>
          <div
            className="pdp__gallery"
            style={
              isMorphTarget ? { viewTransitionName: 'product-hero' } : undefined
            }
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              if (Math.abs(delta) > 40) {
                selectSlide(
                  delta < 0
                    ? (imgIdx + 1) % product.gallery.length
                    : (imgIdx - 1 + product.gallery.length) % product.gallery.length
                );
              }
              touchStartX.current = null;
            }}
          >
            <OptimizedImage
              key={activeSlide.src + imgIdx}
              src={activeSlide.src}
              alt={activeSlide.alt}
              sizes="(max-width: 899px) 100vw, 52vw"
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className={`pdp__gallery-img ${
                activeSlide.objectPosition === 'top' ? 'pdp__gallery-img--top' : ''
              } ${hasSwapped ? 'pdp__gallery-img--swap' : ''}`}
            />

            <button
              type="button"
              className="pdp__gallery-wish"
              aria-pressed={wished}
              aria-label={
                wished ? `Remove ${product.name} from wishlist` : `Save ${product.name}`
              }
              onClick={() => toggleWishlist(product.slug)}
            >
              <Heart
                size={23}
                strokeWidth={1.75}
                fill={wished ? 'currentColor' : 'none'}
              />
            </button>
          </div>

          <div className="pdp__dots" role="tablist" aria-label="Product photos">
            {product.gallery.map((g, i) => (
              <button
                key={`${g.src}-${i}`}
                type="button"
                role="tab"
                aria-selected={imgIdx === i}
                aria-label={`View photo ${i + 1}`}
                className={`pdp__dot ${imgIdx === i ? 'pdp__dot--active' : ''}`}
                onClick={() => selectSlide(i)}
              />
            ))}
          </div>

          <div className="pdp__thumbs">
            {product.gallery.map((g, i) => (
              <button
                key={`thumb-${g.src}-${i}`}
                type="button"
                className={`pdp__thumb ${imgIdx === i ? 'pdp__thumb--active' : ''}`}
                aria-label={`Select thumbnail ${i + 1}`}
                onClick={() => selectSlide(i)}
              >
                <OptimizedImage
                  src={g.src}
                  alt={g.alt}
                  sizes="160px"
                  thumbOnly
                  loading="lazy"
                  decoding="async"
                  style={{
                    objectPosition: g.objectPosition === 'top' ? 'center top' : 'center',
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details & Controls */}
        <div className="pdp__info">
          <nav className="pdp__breadcrumb" aria-label="Breadcrumb">
            <span>{product.breadcrumb[0]}</span>
            <span aria-hidden="true">/</span>
            <span>{product.breadcrumb[1]}</span>
          </nav>

          <h1 ref={headingRef} tabIndex={-1} className="pdp__title">
            {product.name}
          </h1>
          <p className="pdp__price tabular">{formatINR(product.price)}</p>
          <p className="pdp__tax">Inclusive of taxes</p>

          {/* Color Swatches */}
          {hasSwatches && product.swatches && (
            <div className="pdp__variant-block">
              <div className="pdp__variant-head">
                <span>
                  <strong>Colour</strong> — {selectedColor}
                </span>
              </div>
              <div className="pdp__swatches" role="group" aria-label="Choose colour">
                {product.swatches.map((swatch) => {
                  const active = selectedColor === swatch.label;
                  return (
                    <button
                      key={swatch.label}
                      type="button"
                      className={`swatch ${active ? 'swatch--active' : ''}`}
                      aria-label={swatch.label}
                      aria-pressed={active}
                      onClick={() => handleSelectSwatch(swatch.label, swatch.image)}
                    >
                      <span
                        className="swatch__fill"
                        style={{ background: swatch.cssColor }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector (for Apparel) */}
          {hasSizes && product.sizes && (
            <div className="pdp__variant-block">
              <div className="pdp__variant-head">
                <strong>Select size</strong>
                <button
                  type="button"
                  className="size-guide-btn"
                  onClick={() => sizeGuideRef.current?.showModal()}
                >
                  Size guide
                </button>
              </div>
              <div className="size-grid" role="group" aria-label="Choose size">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      className={`size-btn ${active ? 'size-btn--active' : ''}`}
                      aria-pressed={active}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* PIN Delivery Check */}
          {!hasSizes && (
            <form className="pin-check" onSubmit={handleCheckPin}>
              <label htmlFor="pin-input" className="pin-check__label">
                Check delivery
              </label>
              <div className="pin-check__row">
                <input
                  id="pin-input"
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="Enter PIN code"
                  className="pin-check__input tabular"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                />
                <button type="submit" className="pin-check__btn">
                  Check
                </button>
              </div>
              {pinStatus && (
                <p
                  className="pin-check__msg"
                  style={{
                    color: pinStatus.ok ? 'var(--color-success)' : 'var(--color-error)',
                  }}
                >
                  {pinStatus.text}
                </p>
              )}
            </form>
          )}

          {/* Desktop inline Add to Bag button */}
          <div className="pdp__desktop-cta">
            <button
              type="button"
              className="cta-btn cta-btn--black"
              onClick={handleAddToBag}
            >
              <span>Add to bag</span>
              <span className="tabular">{formatINR(product.price)}</span>
            </button>
          </div>

          {/* Native <details> Accordions */}
          <div className="accordion">
            <details className="accordion__item">
              <summary className="accordion__summary">
                <span>{product.detailsHeading}</span>
                <span className="accordion__icon" aria-hidden="true">
                  <Plus size={18} strokeWidth={1.75} />
                </span>
              </summary>
              <div className="accordion__content">
                <p style={{ marginBlockEnd: 10 }}>{product.description}</p>
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    listStyle: 'disc',
                    paddingInlineStart: 18,
                  }}
                >
                  {product.detailsItems.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>
            </details>

            <details className="accordion__item">
              <summary className="accordion__summary">
                <span>{hasSizes ? 'Delivery & returns' : 'Shipping & returns'}</span>
                <span className="accordion__icon" aria-hidden="true">
                  <Plus size={18} strokeWidth={1.75} />
                </span>
              </summary>
              <div className="accordion__content">
                <p>{product.shippingText}</p>
              </div>
            </details>
          </div>

          {/* Subtle quick checkout link on desktop */}
          <div className="pdp__desktop-quick-buy">
            <button
              type="button"
              style={{
                textDecoration: 'underline',
                textUnderlineOffset: 3,
                fontWeight: 600,
              }}
              onClick={() => {
                handleAddToBag();
                navigate('/bag');
              }}
            >
              Buy now &amp; view bag
            </button>
          </div>
        </div>
      </div>

      {/* Related products */}
      <section
        className="section deferred-section"
        style={{ marginBlockStart: 72 }}
        aria-labelledby="related-heading"
      >
        <div className="container">
          <div className="section__head" data-reveal="">
            <h2 id="related-heading" className="section__title">
              You might also like
            </h2>
          </div>
          <div className="product-grid">
            {related.map((p, idx) => (
              <ProductCard
                key={p.id}
                product={p}
                variant="grid"
                showQuickAdd
                index={idx}
                reveal
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sticky Mobile Bottom CTA Bar */}
      <div className="sticky-bottom-bar sticky-bottom-bar--pdp">
        <button
          type="button"
          className="cta-btn cta-btn--black"
          onClick={handleAddToBag}
        >
          <span>Add to bag</span>
          <span className="tabular">{formatINR(product.price)}</span>
        </button>
      </div>

      {/* Size Guide Dialog */}
      <dialog
        ref={sizeGuideRef}
        className="sheet-dialog sheet-dialog--wide"
        aria-labelledby="size-guide-title"
        onCancel={(e) => {
          e.preventDefault();
          void closeDialogSmoothly(sizeGuideRef.current);
        }}
        onClick={(e) => {
          if (e.target === sizeGuideRef.current)
            void closeDialogSmoothly(sizeGuideRef.current);
        }}
      >
        <div className="sheet-dialog__header">
          <h2 id="size-guide-title" className="sheet-dialog__title">
            Oversized fit size guide
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close size guide"
            onClick={() => void closeDialogSmoothly(sizeGuideRef.current)}
          >
            <X size={20} />
          </button>
        </div>
        <div className="sheet-dialog__body">
          <p style={{ fontSize: 13, color: '#555', marginBlockEnd: 14 }}>
            Measured flat in inches. Size down for a closer regular fit.
          </p>
          <div style={{ overflowX: 'auto' }}>
            <table
              style={{
                inlineSize: '100%',
                borderCollapse: 'collapse',
                fontSize: 14,
                textAlign: 'left',
              }}
            >
              <thead>
                <tr style={{ borderBlockEnd: '1.5px solid #0a0a0a' }}>
                  <th style={{ padding: '8px 6px' }}>Size</th>
                  <th style={{ padding: '8px 6px' }}>Chest</th>
                  <th style={{ padding: '8px 6px' }}>Length</th>
                  <th style={{ padding: '8px 6px' }}>Shoulder</th>
                </tr>
              </thead>
              <tbody className="tabular">
                {[
                  ['S', '42"', '27.5"', '20.5"'],
                  ['M', '44"', '28.5"', '21.5"'],
                  ['L', '46"', '29.5"', '22.5"'],
                  ['XL', '48"', '30.5"', '23.5"'],
                  ['XXL', '50"', '31.0"', '24.5"'],
                ].map(([s, c, l, sh]) => (
                  <tr key={s} style={{ borderBlockEnd: '1px solid #e5e5e5' }}>
                    <td style={{ padding: '10px 6px', fontWeight: 700 }}>{s}</td>
                    <td style={{ padding: '10px 6px' }}>{c}</td>
                    <td style={{ padding: '10px 6px' }}>{l}</td>
                    <td style={{ padding: '10px 6px' }}>{sh}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </dialog>
    </main>
  );
}
