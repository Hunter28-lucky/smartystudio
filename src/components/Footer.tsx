import { Link } from 'react-router-dom';
import { Instagram, Plus } from 'lucide-react';
import { BrandMark } from './BrandMark';

const FOOTER_GROUPS = [
  {
    heading: 'Shop',
    links: [
      { label: 'New In', to: '/new-in' },
      { label: 'Men', to: '/men' },
      { label: 'Women', to: '/women' },
      { label: 'Anime', to: '/anime' },
      { label: 'Toys', to: '/toys' },
      { label: 'Tech', to: '/tech' },
    ],
  },
  {
    heading: 'Help',
    links: [
      { label: 'Track order', to: '/track-order' },
      { label: 'Returns', to: '/returns' },
      { label: 'FAQs', to: '/faqs' },
      { label: 'Shipping', to: '/shipping' },
    ],
  },
  {
    heading: 'About',
    links: [
      { label: 'Our story', to: '/about' },
      { label: 'Stores', to: '/stores' },
      { label: 'Careers', to: '/careers' },
    ],
  },
  {
    heading: 'Contact',
    links: [
      { label: 'Contact us', to: '/contact' },
      { label: 'Support', to: '/support' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        {/* Desktop Brand Column + Mobile Brand/Social Top Row */}
        <div className="site-footer__brand">
          <Link to="/" aria-label="Smarty Stylo Home">
            <BrandMark variant="light" size="lg" />
          </Link>

          <a
            href="https://instagram.com/smartystylo"
            target="_blank"
            rel="noreferrer"
            className="site-footer__ig-pill"
            aria-label="Smarty Stylo on Instagram"
          >
            <Instagram size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>@smartystylo</span>
          </a>
        </div>

        {/* Mobile Accordions (< 900px) */}
        <nav className="site-footer__mobile-nav" aria-label="Footer navigation">
          {FOOTER_GROUPS.map((group) => (
            <details key={group.heading} className="footer-acc">
              <summary className="footer-acc__summary">
                <span>{group.heading}</span>
                <span className="footer-acc__icon" aria-hidden="true">
                  <Plus size={16} strokeWidth={1.85} />
                </span>
              </summary>
              <ul className="footer-acc__list">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="footer-acc__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </nav>

        {/* Mobile Bottom Legal Strip (< 900px) */}
        <div className="site-footer__meta">
          <span>© 2026 Smarty Stylo</span>
          <span>India · ₹ INR</span>
        </div>

        {/* Desktop 5-Column Layout (>= 900px, unchanged pin-precise reference!) */}
        <div className="site-footer__cols">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.heading}>
              <h3 className="site-footer__heading">{group.heading}</h3>
              <ul className="site-footer__list">
                {group.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="site-footer__link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="site-footer__heading">Instagram</h3>
            <ul className="site-footer__list">
              <li>
                <a
                  href="https://instagram.com/smartystylo"
                  target="_blank"
                  rel="noreferrer"
                  className="site-footer__link"
                >
                  <Instagram size={15} strokeWidth={1.8} aria-hidden="true" />
                  <span>@smartystylo</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
