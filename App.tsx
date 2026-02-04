
import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Collections from './pages/Collections';
import CollectionDetail from './pages/CollectionDetail';
import BlogIndex from './pages/BlogIndex';
import BlogPostDetail from './pages/BlogPostDetail';
import Account from './pages/Account';
import Checkout from './pages/Checkout';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import Cart from './pages/Cart';

const AppContent: React.FC = () => {
  const location = useLocation();
  const isCheckout = location.pathname === '/checkout';
  const isLogin = location.pathname === '/entrar';

  const showHeaderFooter = !isCheckout && !isLogin;

  return (
    <div className="min-h-screen flex flex-col">
      {showHeaderFooter && <Header />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/produtos" element={<CollectionDetail />} />
          <Route path="/produto/:id" element={<ProductDetail />} />
          <Route path="/colecoes" element={<Collections />} />
          <Route path="/colecao/:id" element={<CollectionDetail />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:id" element={<BlogPostDetail />} />
          <Route path="/conta" element={<Account />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/carrinho" element={<Cart />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/entrar" element={<Login />} />
        </Routes>
      </div>
      {showHeaderFooter && <Footer />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AppContent />
    </Router>
  );
};

export default App;
