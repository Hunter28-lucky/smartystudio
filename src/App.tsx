import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { useScrollReveal } from './hooks/useReveal';
import { registerRoutePrefetchers } from './lib/transitions';

const loadCategoryPage = () => import('./pages/CategoryPage');
const loadProductDetailPage = () => import('./pages/ProductDetailPage');
const loadBagPage = () => import('./pages/BagPage');
const loadCheckoutPage = () => import('./pages/CheckoutPage');
const loadInfoPage = () => import('./pages/InfoPage');

const CategoryPage = lazy(() =>
  loadCategoryPage().then((m) => ({ default: m.CategoryPage }))
);
const ProductDetailPage = lazy(() =>
  loadProductDetailPage().then((m) => ({ default: m.ProductDetailPage }))
);
const BagPage = lazy(() => loadBagPage().then((m) => ({ default: m.BagPage })));
const CheckoutPage = lazy(() =>
  loadCheckoutPage().then((m) => ({ default: m.CheckoutPage }))
);
const InfoPage = lazy(() => loadInfoPage().then((m) => ({ default: m.InfoPage })));

registerRoutePrefetchers({
  category: loadCategoryPage,
  product: loadProductDetailPage,
  bag: loadBagPage,
  checkout: loadCheckoutPage,
  info: loadInfoPage,
});

function RouteFallback() {
  return (
    <div className="route-fallback" role="status" aria-label="Loading page">
      <div className="route-fallback__bar" aria-hidden="true" />
    </div>
  );
}

function ToastBanner() {
  const { toast } = useStore();
  if (!toast) return null;
  return (
    <div className="toast" role="status" aria-live="polite">
      {toast}
    </div>
  );
}

function AppShell() {
  const location = useLocation();
  useScrollReveal(location.pathname);

  // Quietly prefetch high-intent routes after initial render finishes
  useEffect(() => {
    const run = () => {
      void loadCategoryPage();
      void loadProductDetailPage();
      void loadBagPage();
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 2200 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = globalThis.setTimeout(run, 1400);
    return () => globalThis.clearTimeout(timer);
  }, []);

  // Scroll to top smoothly on non-PDP route changes (PDP handles its own reset)
  useEffect(() => {
    if (!location.pathname.startsWith('/product/')) {
      window.scrollTo({ top: 0 });
    }
  }, [location.pathname]);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minBlockSize: '100dvh' }}>
      <Header />
      <div style={{ flex: 1 }}>
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/new-in" element={<CategoryPage category="new-in" />} />
            <Route path="/men" element={<CategoryPage category="men" />} />
            <Route path="/women" element={<CategoryPage category="women" />} />
            <Route path="/anime" element={<CategoryPage category="anime" />} />
            <Route path="/toys" element={<CategoryPage category="toys" />} />
            <Route path="/tech" element={<CategoryPage category="tech" />} />
            <Route path="/all" element={<CategoryPage category="all" />} />
            <Route path="/product/:slug" element={<ProductDetailPage />} />
            <Route path="/bag" element={<BagPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/track-order" element={<InfoPage page="track-order" />} />
            <Route path="/returns" element={<InfoPage page="returns" />} />
            <Route path="/faqs" element={<InfoPage page="faqs" />} />
            <Route path="/shipping" element={<InfoPage page="shipping" />} />
            <Route path="/about" element={<InfoPage page="about" />} />
            <Route path="/stores" element={<InfoPage page="stores" />} />
            <Route path="/careers" element={<InfoPage page="careers" />} />
            <Route path="/contact" element={<InfoPage page="contact" />} />
            <Route path="/support" element={<InfoPage page="support" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
      <ToastBanner />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <AppShell />
      </StoreProvider>
    </BrowserRouter>
  );
}

export default App;
