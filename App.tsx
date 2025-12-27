
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar, Footer } from './components/Layout';
import { Home } from './pages/Home';
import { ProductDetail } from './pages/ProductDetail';
import { Science } from './pages/Science';
import { About } from './pages/About';
import { Shop } from './pages/Shop';
import { Subscription } from './pages/Subscription';
import { ReviewsPage } from './pages/Reviews';
import { Contact } from './pages/Contact';
import { Policies } from './pages/Policies';
import { Blog } from './pages/Blog';
import { CartProvider } from './context/CartContext';
import { CartDrawer } from './components/CartDrawer';

// Scroll to top helper
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const App: React.FC = () => {
  return (
    <CartProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <CartDrawer />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Shop />} />
              <Route path="/products/:id" element={<ProductDetail />} />
              <Route path="/collections/:category" element={<Shop />} />
              <Route path="/bundles" element={<Shop category="Bundles" />} />
              <Route path="/science" element={<Science />} />
              <Route path="/about" element={<About />} />
              <Route path="/subscription" element={<Subscription />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/policies" element={<Policies />} />
              <Route path="/blog" element={<Blog />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
