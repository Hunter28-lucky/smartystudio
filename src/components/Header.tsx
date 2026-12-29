import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BrandMark } from './BrandMark';
import { formatINR, getProductBySlug, NAV_LINKS, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { getThumbSrc } from '../lib/media';
import { closeDialogSmoothly, prefetchRoute } from '../lib/transitions';

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bagCount, wishlist, toggleWishlist, addToBag } = useStore();
  const isHome = location.pathname === '/';

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [bagBump, setBagBump] = useState(false);

  const prevBagCount = useRef(bagCount);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDialogElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const wishDialogRef = useRef<HTMLDialogElement>(null);

  // Scroll state (glass elevation) + scroll-progress fallback for browsers
  // lacking native CSS animation-timeline: scroll()
  useEffect(() => {
    const supportsScrollTimeline =
      typeof window !== 'undefined' &&
      Boolean(window.CSS?.supports?.('animation-timeline', 'scroll()'));

    let ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      setScrolled(y > 20);
      if (!supportsScrollTimeline && progressRef.current) {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const pct = scrollable > 0 ? Math.min(1, Math.max(0, y / scrollable)) : 0;
        progressRef.current.style.setProperty('--scroll-progress', String(pct));
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Pulse bag indicator whenever item count increases
  useEffect(() => {
    if (bagCount > prevBagCount.current) {
      setBagBump(false);
      const raf = window.requestAnimationFrame(() => setBagBump(true));
      const timer = window.setTimeout(() => setBagBump(false), 420);
      prevBagCount.current = bagCount;
      return () => {
        window.cancelAnimationFrame(raf);
        window.clearTimeout(timer);
      };
    }
    prevBagCount.current = bagCount;
  }, [bagCount]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 5);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.subType.toLowerCase().includes(q) ||
        p.categories.some((c) => c.includes(q)) ||
        p.breadcrumb.some((b) => b.toLowerCase().includes(q))
    );
  }, [query]);

  const wishProducts = useMemo(
    () =>
      wishlist
        .map((s) => getProductBySlug(s))
        .filter((p): p is NonNullable<typeof p> => Boolean(p)),
    [wishlist]
  );

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate('/');
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`site-header ${scrolled ? 'is-scrolled' : ''}`}
      >
        <div className="site-header__inner">
          {/* Mobile Left: Menu on Home, Back chevron on sub-pages */}
          <div className="site-header__left-mobile">
            {isHome ? (
              <button
                type="button"
                className="icon-btn"
                aria-label="Open menu"
                onClick={() => drawerRef.current?.showModal()}
              >
                <Menu size={22} strokeWidth={1.85} />
              </button>
            ) : (
              <button
                type="button"
                className="icon-btn"
                aria-label="Go back"
                onClick={handleBack}
              >
                <ChevronLeft size={23} strokeWidth={1.9} />
              </button>
            )}
          </div>

          {/* Desktop Brand (Left) */}
          <Link to="/" className="site-header__brand-desktop" aria-label="Smarty Stylo Home">
            <BrandMark variant="dark" size="md" />
          </Link>

          {/* Mobile Brand (Center) */}
          <Link to="/" className="site-header__brand-mobile" aria-label="Smarty Stylo Home">
            <BrandMark variant="dark" size="sm" />
          </Link>

          {/* Desktop Center Nav */}
          <nav className="site-header__nav" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const active = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className="site-header__nav-link"
                  aria-current={active ? 'page' : undefined}
                  onPointerEnter={() => prefetchRoute(link.to)}
                  onFocus={() => prefetchRoute(link.to)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="site-header__actions">
            {/* Desktop Search Box */}
            <div className="site-header__search-wrap">
              <form
                role="search"
                className="search-box"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (results[0]) {
                    navigate(`/product/${results[0].slug}`);
                    setSearchFocused(false);
                    setQuery('');
                  }
                }}
              >
                <Search size={15} strokeWidth={1.9} color="#666666" aria-hidden="true" />
                <input
                  type="search"
                  className="search-box__input"
                  placeholder="Search products"
                  aria-label="Search products"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => window.setTimeout(() => setSearchFocused(false), 160)}
                />
              </form>

              {searchFocused && (
                <div className="search-dropdown" role="listbox" aria-label="Search results">
                  {results.length === 0 ? (
                    <div style={{ padding: '14px', fontSize: '13px', color: '#666' }}>
                      No products found for “{query}”.
                    </div>
                  ) : (
                    results.map((item) => (
                      <Link
                        key={item.id}
                        to={`/product/${item.slug}`}
                        className="search-dropdown__item"
                        onMouseDown={(e) => e.preventDefault()}
                        onPointerEnter={() => prefetchRoute(`/product/${item.slug}`)}
                        onClick={() => {
                          setSearchFocused(false);
                          setQuery('');
                        }}
                      >
                        <img
                          src={getThumbSrc(item.cardImage)}
                          alt={item.name}
                          width={48}
                          height={48}
                          decoding="async"
                          className="search-dropdown__thumb"
                        />
                        <div style={{ minInlineSize: 0 }}>
                          <div style={{ fontSize: '13px', fontWeight: 700 }}>{item.name}</div>
                          <div className="tabular" style={{ fontSize: '12px', color: '#555' }}>
                            {formatINR(item.price)}
                          </div>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Mobile Search Icon */}
            <button
              type="button"
              className="icon-btn mobile-search-btn"
              aria-label="Search products"
              onClick={() => searchDialogRef.current?.showModal()}
            >
              <Search size={21} strokeWidth={1.85} />
            </button>

            {/* Desktop Wishlist Icon */}
            <button
              type="button"
              className="icon-btn wishlist-btn-header"
              aria-label={`Wishlist (${wishlist.length})`}
              onClick={() => wishDialogRef.current?.showModal()}
            >
              <Heart size={20} strokeWidth={1.75} />
              {wishlist.length > 0 && <span className="wishlist-dot" aria-hidden="true" />}
            </button>

            {/* Bag Link */}
            <Link
              to="/bag"
              className={`bag-btn ${bagBump ? 'bag-btn--bump' : ''}`}
              aria-label={`Shopping bag (${bagCount} items)`}
              onPointerEnter={() => prefetchRoute('/bag')}
              onFocus={() => prefetchRoute('/bag')}
            >
              <span className="icon-btn" style={{ inlineSize: 24, blockSize: 24 }}>
                <ShoppingBag size={20} strokeWidth={1.8} />
                {bagCount > 0 && (
                  <span className="bag-btn__badge-mobile tabular">{bagCount}</span>
                )}
              </span>
              <span className="bag-btn__count-desktop tabular">({bagCount})</span>
            </Link>
          </div>
        </div>

        {/* Scroll progress hairline */}
        <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      </header>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        className="nav-drawer"
        aria-label="Store navigation"
        onCancel={(e) => {
          e.preventDefault();
          void closeDialogSmoothly(drawerRef.current);
        }}
        onClick={(e) => {
          if (e.target === drawerRef.current) void closeDialogSmoothly(drawerRef.current);
        }}
      >
        <div className="nav-drawer__panel">
          <div className="nav-drawer__top">
            <Link to="/" onClick={() => void closeDialogSmoothly(drawerRef.current)}>
              <BrandMark variant="dark" size="sm" />
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => void closeDialogSmoothly(drawerRef.current)}
              autoFocus
            >
              <X size={22} />
            </button>
          </div>
          <nav className="nav-drawer__links" aria-label="Mobile categories">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="nav-drawer__link"
                onClick={() => void closeDialogSmoothly(drawerRef.current)}
              >
                <span>{link.label}</span>
                <ChevronRight size={18} strokeWidth={1.8} />
              </Link>
            ))}
          </nav>
          <div className="nav-drawer__secondary">
            <button
              type="button"
              style={{ textAlign: 'left', fontWeight: 600, color: '#111' }}
              onClick={() => {
                void closeDialogSmoothly(drawerRef.current).then(() => {
                  wishDialogRef.current?.showModal();
                });
              }}
            >
              Wishlist ({wishlist.length})
            </button>
            <Link to="/track-order" onClick={() => void closeDialogSmoothly(drawerRef.current)}>
              Track order
            </Link>
            <Link to="/faqs" onClick={() => void closeDialogSmoothly(drawerRef.current)}>
              Returns &amp; FAQs
            </Link>
            <Link to="/about" onClick={() => void closeDialogSmoothly(drawerRef.current)}>
              Our story
            </Link>
            <Link to="/contact" onClick={() => void closeDialogSmoothly(drawerRef.current)}>
              Support
            </Link>
          </div>
        </div>
      </dialog>

      {/* Mobile Search Dialog */}
      <dialog
        ref={searchDialogRef}
        className="sheet-dialog"
        aria-labelledby="mobile-search-title"
        onCancel={(e) => {
          e.preventDefault();
          void closeDialogSmoothly(searchDialogRef.current);
        }}
        onClick={(e) => {
          if (e.target === searchDialogRef.current)
            void closeDialogSmoothly(searchDialogRef.current);
        }}
      >
        <div className="sheet-dialog__header">
          <h2 id="mobile-search-title" className="sheet-dialog__title">
            Search
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close search"
            onClick={() => void closeDialogSmoothly(searchDialogRef.current)}
          >
            <X size={20} />
          </button>
        </div>
        <div className="sheet-dialog__body">
          <div className="search-box" style={{ marginBlockEnd: 12 }}>
            <Search size={16} color="#666" />
            <input
              type="search"
              className="search-box__input"
              placeholder="Search earbuds, tees, mecha..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
          </div>
          <div>
            {results.length === 0 ? (
              <p style={{ fontSize: 13, color: '#666', paddingBlock: 12 }}>
                No products found for “{query}”.
              </p>
            ) : (
              results.map((item) => (
                <Link
                  key={item.id}
                  to={`/product/${item.slug}`}
                  className="search-dropdown__item"
                  onClick={() => {
                    void closeDialogSmoothly(searchDialogRef.current);
                    setQuery('');
                  }}
                >
                  <img
                    src={getThumbSrc(item.cardImage)}
                    alt={item.name}
                    width={48}
                    height={48}
                    decoding="async"
                    className="search-dropdown__thumb"
                  />
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{item.name}</div>
                    <div className="tabular" style={{ fontSize: 13, color: '#555' }}>
                      {formatINR(item.price)}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>
      </dialog>

      {/* Wishlist Dialog */}
      <dialog
        ref={wishDialogRef}
        className="sheet-dialog"
        aria-labelledby="wishlist-title"
        onCancel={(e) => {
          e.preventDefault();
          void closeDialogSmoothly(wishDialogRef.current);
        }}
        onClick={(e) => {
          if (e.target === wishDialogRef.current)
            void closeDialogSmoothly(wishDialogRef.current);
        }}
      >
        <div className="sheet-dialog__header">
          <h2 id="wishlist-title" className="sheet-dialog__title">
            Wishlist ({wishProducts.length})
          </h2>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close wishlist"
            onClick={() => void closeDialogSmoothly(wishDialogRef.current)}
          >
            <X size={20} />
          </button>
        </div>
        <div className="sheet-dialog__body">
          {wishProducts.length === 0 ? (
            <p style={{ fontSize: 14, color: '#666' }}>
              Tap the heart icon on any product to save it here.
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {wishProducts.map((p) => (
                <div
                  key={p.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '68px 1fr auto',
                    gap: 12,
                    alignItems: 'center',
                    borderBlockEnd: '1px solid #ececec',
                    paddingBlockEnd: 12,
                  }}
                >
                  <Link
                    to={`/product/${p.slug}`}
                    onClick={() => void closeDialogSmoothly(wishDialogRef.current)}
                  >
                    <img
                      src={getThumbSrc(p.cardImage)}
                      alt={p.name}
                      width={68}
                      height={68}
                      decoding="async"
                      style={{
                        inlineSize: 68,
                        blockSize: 68,
                        objectFit: 'cover',
                        background: 'var(--color-surface-card)',
                      }}
                    />
                  </Link>
                  <div>
                    <Link
                      to={`/product/${p.slug}`}
                      style={{ fontSize: 14, fontWeight: 700 }}
                      onClick={() => void closeDialogSmoothly(wishDialogRef.current)}
                    >
                      {p.name}
                    </Link>
                    <div className="tabular" style={{ fontSize: 13, fontWeight: 700 }}>
                      {formatINR(p.price)}
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                    <button
                      type="button"
                      style={{
                        background: '#0a0a0a',
                        color: '#fff',
                        padding: '6px 10px',
                        fontSize: 12,
                        fontWeight: 700,
                      }}
                      onClick={() => {
                        addToBag({ productSlug: p.slug });
                        void closeDialogSmoothly(wishDialogRef.current);
                      }}
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label={`Remove ${p.name} from wishlist`}
                      onClick={() => toggleWishlist(p.slug)}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
