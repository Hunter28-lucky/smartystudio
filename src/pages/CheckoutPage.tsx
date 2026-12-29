import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, ShoppingBag } from 'lucide-react';
import { formatINR, INDIAN_STATES } from '../data/catalog';
import { OrderRecord, useStore } from '../context/StoreContext';
import { getThumbSrc } from '../lib/media';

export function CheckoutPage() {
  const {
    cart,
    subtotal,
    discount,
    deliveryFee,
    totalWithDelivery,
    placeOrder,
  } = useStore();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [street, setStreet] = useState('');
  const [pin, setPin] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCsc, setCardCsc] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  if (confirmedOrder) {
    return (
      <main className="checkout-page">
        <div className="container" style={{ maxInlineSize: 600 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-success)', marginBlockEnd: 10 }}>
            <CheckCircle2 size={28} strokeWidth={2} className="order-confirm-icon" />
            <span style={{ fontSize: 14, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Order placed
            </span>
          </div>
          <h1 className="checkout-title" style={{ marginBlockEnd: 8 }}>
            Thanks, {confirmedOrder.address.fullName.split(' ')[0]}.
          </h1>
          <p style={{ fontSize: 15, color: '#444', marginBlockEnd: 20 }}>
            Demo checkout confirmation for order{' '}
            <strong className="tabular">{confirmedOrder.id}</strong>. No real payment was charged.
          </p>

          <div style={{ border: '1px solid var(--color-border)', padding: 18, marginBlockEnd: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBlockEnd: 10, fontSize: 14 }}>
              <span>Payment method</span>
              <strong style={{ textTransform: 'uppercase' }}>{confirmedOrder.paymentMethod}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBlockEnd: 10, fontSize: 14 }}>
              <span>Ship to</span>
              <span style={{ textAlign: 'right' }}>
                {confirmedOrder.address.city}, {confirmedOrder.address.state} {confirmedOrder.address.pin}
              </span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="tabular">{formatINR(confirmedOrder.total)}</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/track-order" className="cta-btn cta-btn--black" style={{ maxInlineSize: 220 }}>
              Track order
            </Link>
            <Link to="/" className="cta-btn cta-btn--orange" style={{ maxInlineSize: 220 }}>
              Continue shopping
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="checkout-page">
        <div className="container" style={{ maxInlineSize: 560 }}>
          <h1 className="checkout-title">
            <span>Checkout</span>
            <ShoppingBag size={26} strokeWidth={1.8} />
          </h1>
          <p style={{ fontSize: 15, color: '#555', marginBlockEnd: 18 }}>
            Your bag is empty. Add an item before proceeding to checkout.
          </p>
          <Link to="/" className="cta-btn cta-btn--orange" style={{ maxInlineSize: 260 }}>
            <span>Browse drops</span>
            <ArrowRight size={18} strokeWidth={2.2} />
          </Link>
        </div>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      items: cart,
      subtotal,
      discount,
      delivery: deliveryFee,
      total: totalWithDelivery,
      paymentMethod,
      address: { fullName, phone, street, pin, city, state },
    });
    setConfirmedOrder(order);
    window.scrollTo({ top: 0 });
  };

  return (
    <main className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">
          <span>Checkout</span>
          <ShoppingBag size={26} strokeWidth={1.8} aria-hidden="true" />
        </h1>

        <form onSubmit={handleSubmit} className="checkout-layout">
          <div>
            {/* Mini Item Summary */}
            <div>
              {cart.map((item) => (
                <div key={item.key} className="checkout-mini-item">
                  <img
                    src={getThumbSrc(item.image)}
                    alt={item.name}
                    width={54}
                    height={54}
                    decoding="async"
                  />
                  <div style={{ minInlineSize: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{item.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-muted)', marginBlockStart: 2 }}>
                      {[item.color, item.size].filter(Boolean).join(' / ')}
                      {(item.color || item.size) ? '   ' : ''}
                      Qty {item.qty}
                    </div>
                  </div>
                  <div className="tabular" style={{ fontSize: 14, fontWeight: 800 }}>
                    {formatINR(item.price * item.qty)}
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Address */}
            <section aria-labelledby="address-heading">
              <h2 id="address-heading" className="form-heading">
                Delivery address
              </h2>

              <div className="field-stack">
                <div>
                  <label htmlFor="full-name" className="visually-hidden">
                    Full name
                  </label>
                  <input
                    id="full-name"
                    name="fullname"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Full name"
                    className="field__input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                  <span className="field__error">Please enter your full name.</span>
                </div>

                <div>
                  <label htmlFor="mobile-number" className="visually-hidden">
                    Mobile number
                  </label>
                  <input
                    id="mobile-number"
                    name="tel"
                    type="tel"
                    inputMode="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    autoComplete="tel"
                    placeholder="Mobile number"
                    className="field__input"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <span className="field__error">Enter a valid 10-digit mobile number.</span>
                </div>

                <div>
                  <label htmlFor="street-address" className="visually-hidden">
                    House number, street and area
                  </label>
                  <input
                    id="street-address"
                    name="address-line1"
                    type="text"
                    required
                    autoComplete="shipping street-address"
                    placeholder="House number, street and area"
                    className="field__input"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                  />
                  <span className="field__error">Please enter your street address.</span>
                </div>

                <div className="field-row-2">
                  <div>
                    <label htmlFor="pin-code" className="visually-hidden">
                      PIN code
                    </label>
                    <input
                      id="pin-code"
                      name="postal-code"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      pattern="[1-9][0-9]{5}"
                      required
                      autoComplete="shipping postal-code"
                      placeholder="PIN code"
                      className="field__input tabular"
                      value={pin}
                      onChange={(e) => setPin(e.target.value.replace(/\D/g, ''))}
                    />
                    <span className="field__error">Enter 6-digit PIN code.</span>
                  </div>

                  <div>
                    <label htmlFor="city" className="visually-hidden">
                      City
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      required
                      autoComplete="shipping address-level2"
                      placeholder="City"
                      className="field__input"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                    <span className="field__error">Enter your city.</span>
                  </div>
                </div>

                <div>
                  <label htmlFor="state" className="visually-hidden">
                    State
                  </label>
                  <select
                    id="state"
                    name="state"
                    required
                    autoComplete="shipping address-level1"
                    className="field__select"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                  >
                    <option value="" disabled>
                      State
                    </option>
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  <span className="field__error">Please select a state.</span>
                </div>
              </div>
            </section>
          </div>

          {/* Payment + Summary + CTA */}
          <div>
            <section aria-labelledby="payment-heading">
              <h2 id="payment-heading" className="form-heading">
                Payment
              </h2>

              <div className="payment-list" role="radiogroup" aria-label="Payment method">
                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="upi"
                    className="payment-radio"
                    checked={paymentMethod === 'upi'}
                    onChange={() => setPaymentMethod('upi')}
                  />
                  <span>UPI</span>
                </label>

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    className="payment-radio"
                    checked={paymentMethod === 'card'}
                    onChange={() => setPaymentMethod('card')}
                  />
                  <span>Credit or debit card</span>
                </label>

                {paymentMethod === 'card' && (
                  <div className="field-stack" style={{ paddingBlock: 12 }}>
                    <input
                      type="text"
                      inputMode="numeric"
                      autoComplete="cc-number"
                      maxLength={23}
                      placeholder="Card number"
                      className="field__input tabular"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                    />
                    <div className="field-row-2">
                      <div>
                        <span style={{ display: 'block', fontSize: 11, color: '#666', marginBlockEnd: 2 }}>
                          Format: MM/YY
                        </span>
                        <input
                          type="text"
                          autoComplete="cc-exp"
                          maxLength={5}
                          placeholder="MM/YY"
                          className="field__input tabular"
                          value={cardExp}
                          onChange={(e) => setCardExp(e.target.value)}
                        />
                      </div>
                      <div>
                        <span style={{ display: 'block', fontSize: 11, color: '#666', marginBlockEnd: 2 }}>
                          Security code
                        </span>
                        <input
                          type="text"
                          inputMode="numeric"
                          autoComplete="cc-csc"
                          maxLength={4}
                          placeholder="CVV"
                          className="field__input tabular"
                          value={cardCsc}
                          onChange={(e) => setCardCsc(e.target.value.replace(/\D/g, ''))}
                        />
                      </div>
                    </div>
                  </div>
                )}

                <label className="payment-option">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="cod"
                    className="payment-radio"
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                  />
                  <span>Cash on delivery</span>
                </label>
              </div>
            </section>

            {/* Totals */}
            <div style={{ marginBlockStart: 16 }}>
              {discount > 0 && (
                <div className="summary-line" style={{ color: 'var(--color-success)' }}>
                  <span>Discount</span>
                  <span className="tabular">−{formatINR(discount)}</span>
                </div>
              )}

              <div className="summary-line">
                <span>Delivery</span>
                <span className="tabular">
                  {deliveryFee === 0 ? 'Free' : formatINR(deliveryFee)}
                </span>
              </div>

              <div className="summary-total">
                <span>Total</span>
                <span className="tabular">{formatINR(totalWithDelivery)}</span>
              </div>

              <div style={{ marginBlockStart: 18 }}>
                <button type="submit" className="cta-btn cta-btn--orange">
                  <span className="tabular">Pay {formatINR(totalWithDelivery)}</span>
                  <ArrowRight size={18} strokeWidth={2.25} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
