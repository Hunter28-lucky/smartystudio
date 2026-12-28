import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/catalog';

interface InfoPageProps {
  page:
    | 'track-order'
    | 'returns'
    | 'faqs'
    | 'shipping'
    | 'about'
    | 'stores'
    | 'careers'
    | 'contact'
    | 'support';
}

const CONTENT: Record<
  Exclude<InfoPageProps['page'], 'track-order'>,
  { title: string; lead: string; sections: { heading: string; body: string }[] }
> = {
  returns: {
    title: 'Returns & exchanges',
    lead: 'Easy 7-day size exchanges and defect replacements across every Smarty Stylo drop.',
    sections: [
      {
        heading: 'Apparel & tees',
        body: 'Unworn garments with original tags can be exchanged for another size within 7 days of delivery.',
      },
      {
        heading: 'Audio gear & collectibles',
        body: 'Pulse audio gear carries a 1-year hardware warranty. Figures and charms ship double-boxed with damage replacement protection.',
      },
    ],
  },
  faqs: {
    title: 'FAQs',
    lead: 'Quick answers about drops, sizing, payments, and shipping.',
    sections: [
      {
        heading: 'How often do drops land?',
        body: 'Fresh drops across streetwear, anime merch, toys, and audio gear go live every Friday.',
      },
      {
        heading: 'Which coupon codes work?',
        body: 'Use STYLO10 for 10% off, DROP100 for ₹100 off orders above ₹700, or FREESHIP for free delivery.',
      },
      {
        heading: 'Is Cash on Delivery available?',
        body: 'Yes — select Cash on delivery at checkout on eligible Indian PIN codes.',
      },
    ],
  },
  shipping: {
    title: 'Shipping',
    lead: 'Fast nationwide dispatch in 24–48 hours with real-time tracking.',
    sections: [
      {
        heading: 'Standard delivery',
        body: 'Flat ₹50 nationwide delivery (3–5 business days for metro cities, 5–7 days elsewhere). Free with coupon FREESHIP.',
      },
    ],
  },
  about: {
    title: 'Our story',
    lead: 'Smarty Stylo brings together graphic streetwear, anime culture, collectible figures, and crisp everyday tech in tight weekly drops.',
    sections: [
      {
        heading: 'Built for everyday rotation',
        body: 'Heavyweight 240 GSM combed cotton tees, matte collector vinyl, durable Cordura slings, and tuned wireless audio — priced fairly without drop-day bloat.',
      },
    ],
  },
  stores: {
    title: 'Stores',
    lead: 'Shop online nationwide. Pop-up drop announcements go live first on Instagram @smartystylo.',
    sections: [
      {
        heading: 'Upcoming pop-ups',
        body: 'Follow @smartystylo for early RSVP access to weekend pop-up booths and sample sales.',
      },
    ],
  },
  careers: {
    title: 'Careers',
    lead: 'We are a lean team obsessed with apparel craft, industrial design, and anime artwork.',
    sections: [
      {
        heading: 'Open collaborations',
        body: 'Illustrators, 3D toy sculptors, and apparel patternmakers can reach out anytime via our contact page.',
      },
    ],
  },
  contact: {
    title: 'Contact us',
    lead: 'Questions about an order, sizing, or wholesale? Reach our team directly.',
    sections: [
      {
        heading: 'Instagram',
        body: 'DM @smartystylo for the quickest replies on drops and restocks.',
      },
      {
        heading: 'Support hours',
        body: 'Monday to Saturday, 10:00 AM – 7:00 PM IST.',
      },
    ],
  },
  support: {
    title: 'Support',
    lead: 'Need help with tracking, a return, or a warranty claim?',
    sections: [
      {
        heading: 'Order status',
        body: 'Use the Track order page with your SS-XXXXXX order ID to inspect your placed demo orders.',
      },
    ],
  },
};

export function InfoPage({ page }: InfoPageProps) {
  const { orders } = useStore();
  const [lookupId, setLookupId] = useState('');

  if (page === 'track-order') {
    const matched = lookupId.trim()
      ? orders.filter((o) => o.id.toLowerCase().includes(lookupId.trim().toLowerCase()))
      : orders;

    return (
      <main className="container info-page">
        <h1 className="info-page__title">Track order</h1>
        <p className="info-page__lead">
          Enter your order ID (e.g. SS-123456) to view recent demo orders placed in this browser.
        </p>

        <input
          type="search"
          placeholder="Enter Order ID"
          value={lookupId}
          onChange={(e) => setLookupId(e.target.value)}
          className="field__input"
          style={{ maxInlineSize: 360, marginBlockEnd: 24 }}
        />

        {matched.length === 0 ? (
          <p style={{ fontSize: 14, color: '#666' }}>
            No matching orders yet.{' '}
            <Link to="/" style={{ textDecoration: 'underline', color: '#0a0a0a', fontWeight: 600 }}>
              Shop the latest drop
            </Link>
            .
          </p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {matched.map((ord) => (
              <div
                key={ord.id}
                style={{
                  border: '1px solid var(--color-border)',
                  padding: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800 }}>
                  <span className="tabular">{ord.id}</span>
                  <span className="tabular">{formatINR(ord.total)}</span>
                </div>
                <div style={{ fontSize: 13, color: '#555' }}>
                  {ord.items.map((i) => `${i.name} × ${i.qty}`).join(', ')}
                </div>
                <div style={{ fontSize: 12, color: 'var(--color-success)', fontWeight: 700 }}>
                  Confirmed · Shipping to {ord.address.city}, {ord.address.state}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    );
  }

  const data = CONTENT[page];

  return (
    <main className="container info-page">
      <h1 className="info-page__title">{data.title}</h1>
      <p className="info-page__lead">{data.lead}</p>

      <div className="accordion">
        {data.sections.map((sec, idx) => (
          <details key={sec.heading} className="accordion__item" open={idx === 0}>
            <summary className="accordion__summary">
              <span>{sec.heading}</span>
              <span className="accordion__icon" aria-hidden="true">
                <Plus size={18} strokeWidth={1.75} />
              </span>
            </summary>
            <div className="accordion__content">
              <p>{sec.body}</p>
            </div>
          </details>
        ))}
      </div>
    </main>
  );
}
