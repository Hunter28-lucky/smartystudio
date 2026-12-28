import { useMemo, useRef, useState } from 'react';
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

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { bagCount, wishlist, toggleWishlist, addToBag } = useStore();
  const isHome = location.pathname === '/';

  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const drawerRef = useRef<HTMLDialogElement>(null);
  const searchDialogRef = useRef<HTMLDialogElement>(null);
  const wishDialogRef = useRef<HTMLDialogElement>(null);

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
    () => wishlist.map((s) => getProductBySlug(s)).filter((p): p is NonNullable<typeof p> => Boolean(p)),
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
      <header className="site-header">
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
                        onClick={() => {
                          setSearchFocused(false);
                          setQuery('');
                        }}
                      >
                        <img
                          src={item.cardImage}
                          alt={item.name}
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
            <Link to="/bag" className="bag-btn" aria-label={`Shopping bag (${bagCount} items)`}>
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
      </header>

      {/* Mobile Navigation Drawer */}
      <dialog
        ref={drawerRef}
        className="nav-drawer"
        aria-label="Store navigation"
        onClick={(e) => {
          if (e.target === drawerRef.current) drawerRef.current.close();
        }}
      >
        <div className="nav-drawer__panel">
          <div className="nav-drawer__top">
            <Link to="/" onClick={() => drawerRef.current?.close()}>
              <BrandMark variant="dark" size="sm" />
            </Link>
            <button
              type="button"
              className="icon-btn"
              aria-label="Close menu"
              onClick={() => drawerRef.current?.close()}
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
                onClick={() => drawerRef.current?.close()}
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
                drawerRef.current?.close();
                wishDialogRef.current?.showModal();
              }}
            >
              Wishlist ({wishlist.length})
            </button>
            <Link to="/track-order" onClick={() => drawerRef.current?.close()}>
              Track order
            </Link>
            <Link to="/faqs" onClick={() => drawerRef.current?.close()}>
              Returns &amp; FAQs
            </Link>
            <Link to="/about" onClick={() => drawerRef.current?.close()}>
              Our story
            </Link>
            <Link to="/contact" onClick={() => drawerRef.current?.close()}>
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
        onClick={(e) => {
          if (e.target === searchDialogRef.current) searchDialogRef.current.close();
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
            onClick={() => searchDialogRef.current?.close()}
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
                    searchDialogRef.current?.close();
                    setQuery('');
                  }}
                >
                  <img
                    src={item.cardImage}
                    alt={item.name}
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
        onClick={(e) => {
          if (e.target === wishDialogRef.current) wishDialogRef.current.close();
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
            onClick={() => wishDialogRef.current?.close()}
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
                    onClick={() => wishDialogRef.current?.close()}
                  >
                    <img
                      src={p.cardImage}
                      alt={p.name}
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
                      onClick={() => wishDialogRef.current?.close()}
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
                        wishDialogRef.current?.close();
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
