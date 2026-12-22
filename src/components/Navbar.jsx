import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaWhatsapp, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import Logo from './Logo';
import { visibleCategories as categories } from '../data/products';
import { CategoryIcon } from '../utils/categoryIcons';
import { siteInfo, whatsappLink } from '../data/site';

function AppNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCatsOpen, setMobileCatsOpen] = useState(false);

  const closeMobile = () => {
    setMobileOpen(false);
    setMobileCatsOpen(false);
  };

  return (
    <header className="site-navbar">
      <div className="site-navbar-inner">
        <Link to="/" className="site-navbar-brand" onClick={closeMobile}>
          <Logo size={42} light />
        </Link>

        <nav className={`site-nav ${mobileOpen ? 'open' : ''}`}>
          <NavLink to="/" end className="site-nav-link" onClick={closeMobile}>
            Ana Sayfa
          </NavLink>

          <div className="site-nav-dropdown">
            <button type="button" className="site-nav-link site-nav-dropdown-toggle">
              Kategoriler <FaChevronDown size={11} />
            </button>
            <div className="mega-menu">
              <div className="mega-menu-grid">
                {categories.map((cat) => (
                  <Link key={cat.slug} to={`/kategori/${cat.slug}`} className="mega-menu-item" onClick={closeMobile}>
                    <CategoryIcon name={cat.icon} className="mega-menu-icon" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            </div>
            {/* Mobil için açılır liste */}
            <button
              type="button"
              className="site-nav-link mobile-only site-nav-dropdown-toggle-mobile"
              onClick={() => setMobileCatsOpen((v) => !v)}
            >
              Kategoriler <FaChevronDown size={11} className={mobileCatsOpen ? 'rotated' : ''} />
            </button>
            {mobileCatsOpen && (
              <div className="mega-menu-mobile">
                {categories.map((cat) => (
                  <Link key={cat.slug} to={`/kategori/${cat.slug}`} className="mega-menu-item" onClick={closeMobile}>
                    <CategoryIcon name={cat.icon} className="mega-menu-icon" />
                    <span>{cat.name}</span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/urunler" className="site-nav-link" onClick={closeMobile}>
            Ürünler
          </NavLink>
          <NavLink to="/markalar" className="site-nav-link" onClick={closeMobile}>
            Markalar
          </NavLink>
          <NavLink to="/hakkimizda" className="site-nav-link" onClick={closeMobile}>
            Hakkımızda
          </NavLink>
          <NavLink to="/iletisim" className="site-nav-link" onClick={closeMobile}>
            İletişim
          </NavLink>
          <NavLink to="/banka-bilgileri" className="site-nav-link mobile-only" onClick={closeMobile}>
            Banka Bilgileri
          </NavLink>
        </nav>

        <div className="site-navbar-actions">
          <a
            href={whatsappLink('Merhaba, RotaMarine ürünleri hakkında bilgi almak istiyorum.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-nav d-none d-sm-inline-flex"
          >
            <FaWhatsapp /> {siteInfo.phoneDisplay}
          </a>
          <button
            type="button"
            className="mobile-toggle"
            aria-label="Menüyü aç/kapat"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </header>
  );
}

export default AppNavbar;
