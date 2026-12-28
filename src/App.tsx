import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BagPage } from './pages/BagPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { InfoPage } from './pages/InfoPage';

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
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minBlockSize: '100dvh' }}>
      <Header />
      <div style={{ flex: 1 }}>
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
