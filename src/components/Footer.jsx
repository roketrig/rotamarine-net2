import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebook, FaYoutube, FaWhatsapp, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import Logo from './Logo';
import { visibleCategories as categories } from '../data/products';
import { siteInfo, whatsappLink } from '../data/site';

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-inner footer-grid">
        <div className="footer-col footer-brand-col">
          <Logo size={38} light />
          <p>
            Su üstü radarlardan GPS chartplotlara, VHF telsizden AIS transponderlere kadar
            profesyonel deniz elektroniği ve navigasyon ekipmanları.
          </p>
          <div className="footer-social">
            <a href={siteInfo.facebook} aria-label="Facebook"><FaFacebook /></a>
            <a href={siteInfo.instagram} aria-label="Instagram"><FaInstagram /></a>
            <a href={siteInfo.youtube} aria-label="Youtube"><FaYoutube /></a>
          </div>
        </div>

        <div className="footer-col">
          <h5>Kategoriler</h5>
          <ul>
            {categories.slice(0, 7).map((cat) => (
              <li key={cat.slug}>
                <Link to={`/kategori/${cat.slug}`}>{cat.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h5>Kurumsal</h5>
          <ul>
            <li><Link to="/">Ana Sayfa</Link></li>
            <li><Link to="/urunler">Tüm Ürünler</Link></li>
            <li><Link to="/markalar">Markalar</Link></li>
            <li><Link to="/hakkimizda">Hakkımızda</Link></li>
            <li><Link to="/iletisim">İletişim</Link></li>
            <li><Link to="/banka-bilgileri">Banka Bilgileri</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h5>İletişim</h5>
          <ul className="footer-contact">
            <li><FaPhone /> <a href={siteInfo.phoneHref}>{siteInfo.phoneDisplay}</a></li>
            <li>
              <FaWhatsapp />{' '}
              <a href={whatsappLink('Merhaba, RotaMarine iletişim üzerinden yazıyorum.')} target="_blank" rel="noopener noreferrer">
                WhatsApp'tan Yazın
              </a>
            </li>
            <li><FaEnvelope /> <a href={`mailto:${siteInfo.email}`}>{siteInfo.email}</a></li>
            <li><FaMapMarkerAlt /> {siteInfo.address}</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="section-inner footer-bottom-inner">
          <span>© {new Date().getFullYear()} RotaMarine — Tüm hakları saklıdır.</span>
          <span className="footer-bottom-note">Online satış yapılmamaktadır, sipariş ve bilgi için WhatsApp kullanınız.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
