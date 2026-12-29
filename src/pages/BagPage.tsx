import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Tag, X } from 'lucide-react';
import { formatINR, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { getThumbSrc } from '../lib/media';
import { prefetchRoute } from '../lib/transitions';

export function BagPage() {
  const navigate = useNavigate();
  const {
    cart,
    bagCount,
    subtotal,
    discount,
    totalBeforeDelivery,
    couponCode,
    updateQty,
    removeItem,
    applyCoupon,
    removeCoupon,
  } = useStore();

  const [couponInput, setCouponInput] = useState(couponCode ?? '');
  const [couponMsg, setCouponMsg] = useState<{ ok: boolean; text: string } | null>(
    null
  );

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    setCouponMsg({ ok: res.ok, text: res.message });
  };

  if (cart.length === 0) {
    return (
      <main className="bag-page">
        <div className="container">
          <h1 className="bag-page__title">Your bag (0)</h1>
          <p style={{ fontSize: 15, color: '#555', marginBlockEnd: 18 }}>
            Your bag is empty. Add a piece from our weekly drop to get started.
          </p>
          <Link to="/" className="cta-btn cta-btn--orange" style={{ maxInlineSize: 280 }}>
            <span>Shop best sellers</span>
            <ArrowRight size={18} strokeWidth={2.2} />
          </Link>

          <section className="section" style={{ marginBlockStart: 36 }}>
            <div className="section__head">
              <h2 className="section__title">Best sellers</h2>
            </div>
            <div className="product-grid">
              {PRODUCTS.filter((p) => p.isBestSeller).map((p) => (
                <ProductCard key={p.id} product={p} variant="bestseller" showQuickAdd />
              ))}
            </div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="bag-page">
      <div className="container">
        <h1 className="bag-page__title tabular">Your bag ({bagCount})</h1>

        <div className="bag-layout">
          <div>
            {/* Cart Items */}
            <div>
              {cart.map((item) => (
                <div key={item.key} className="bag-item">
                  <Link to={`/product/${item.productSlug}`}>
                    <img
                      src={getThumbSrc(item.image)}
                      alt={item.name}
                      width={88}
                      height={88}
                      decoding="async"
                      className="bag-item__img"
                    />
                  </Link>

                  <div style={{ minInlineSize: 0 }}>
                    <Link to={`/product/${item.productSlug}`} className="bag-item__name">
                      {item.name}
                    </Link>
                    {(item.color || item.size) && (
                      <p className="bag-item__variant">
                        {[item.color, item.size].filter(Boolean).join(' / ')}
                      </p>
                    )}
                    <p className="bag-item__price tabular">
                      {formatINR(item.price * item.qty)}
                    </p>

                    <div className="qty-stepper" aria-label={`Quantity for ${item.name}`}>
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        aria-label="Decrease quantity"
                        onClick={() => updateQty(item.key, -1)}
                      >
                        <Minus size={14} strokeWidth={2} />
                      </button>
                      <span className="qty-stepper__val tabular">{item.qty}</span>
                      <button
                        type="button"
                        className="qty-stepper__btn"
                        aria-label="Increase quantity"
                        onClick={() => updateQty(item.key, 1)}
                      >
                        <Plus size={14} strokeWidth={2} />
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="icon-btn"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeItem(item.key)}
                  >
                    <X size={18} strokeWidth={1.85} />
                  </button>
                </div>
              ))}
            </div>

            {/* Apply Coupon Collapsible */}
            <details className="coupon-row">
              <summary className="coupon-row__summary">
                <span className="coupon-row__label">
                  <Tag size={18} strokeWidth={1.8} aria-hidden="true" />
                  <span>
                    {couponCode ? `Coupon applied (${couponCode})` : 'Apply coupon'}
                  </span>
                </span>
                <Plus size={18} strokeWidth={1.75} aria-hidden="true" />
              </summary>
              <div style={{ paddingBlockEnd: 14 }}>
                <form
                  onSubmit={handleCouponSubmit}
                  style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 8 }}
                >
                  <input
                    type="text"
                    placeholder="Try STYLO10, DROP100 or FREESHIP"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="field__input"
                    aria-label="Coupon code"
                  />
                  <button
                    type="submit"
                    style={{
                      paddingInline: 20,
                      background: '#0a0a0a',
                      color: '#fff',
                      fontSize: 13,
                      fontWeight: 700,
                    }}
                  >
                    Apply
                  </button>
                </form>
                {couponMsg && (
                  <p
                    style={{
                      marginBlockStart: 6,
                      fontSize: 12,
                      color: couponMsg.ok ? 'var(--color-success)' : 'var(--color-error)',
                    }}
                  >
                    {couponMsg.text}
                  </p>
                )}
                {couponCode && (
                  <button
                    type="button"
                    onClick={() => {
                      removeCoupon();
                      setCouponInput('');
                      setCouponMsg(null);
                    }}
                    style={{
                      marginBlockStart: 6,
                      fontSize: 12,
                      textDecoration: 'underline',
                    }}
                  >
                    Remove coupon
                  </button>
                )}
              </div>
            </details>
          </div>

          {/* Order Summary */}
          <aside className="summary-box">
            <h2 className="summary-box__title">Order summary</h2>

            <div className="summary-line">
              <span>Subtotal</span>
              <span className="tabular">{formatINR(subtotal)}</span>
            </div>

            {discount > 0 && (
              <div className="summary-line" style={{ color: 'var(--color-success)' }}>
                <span>Discount ({couponCode})</span>
                <span className="tabular">−{formatINR(discount)}</span>
              </div>
            )}

            <div className="summary-line summary-line--muted">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <span className="tabular">{formatINR(totalBeforeDelivery)}</span>
            </div>

            <Link to="/" className="continue-link">
              Continue shopping
            </Link>

            <div style={{ marginBlockStart: 20 }}>
              <button
                type="button"
                className="cta-btn cta-btn--orange"
                onPointerEnter={() => prefetchRoute('/checkout')}
                onFocus={() => prefetchRoute('/checkout')}
                onClick={() => navigate('/checkout')}
              >
                <span>Checkout</span>
                <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
              </button>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
