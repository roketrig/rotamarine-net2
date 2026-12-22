import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import './App.css';
import TopBar from './components/TopBar';
import AppNavbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import ProductsPage from './pages/ProductsPage';
import ProductDetailPage from './pages/ProductDetailPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import BankInfoPage from './pages/BankInfoPage';
import BrandsPage from './pages/BrandsPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="d-flex flex-column min-vh-100">
        <TopBar />
        <AppNavbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/urunler" element={<ProductsPage />} />
            <Route path="/urun/:id" element={<ProductDetailPage />} />
            <Route path="/hakkimizda" element={<AboutPage />} />
            <Route path="/iletisim" element={<ContactPage />} />
            <Route path="/banka-bilgileri" element={<BankInfoPage />} />
            <Route path="/markalar" element={<BrandsPage />} />
            <Route path="/kategori/:category" element={<ProductsPage />} />
          </Routes>
        </main>
        <Footer />
        {/* WhatsApp butonu her sayfada görünecek */}
        <WhatsAppButton />
      </div>
    </Router>
  );
}

export default App;