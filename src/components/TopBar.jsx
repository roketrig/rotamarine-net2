import { Link } from 'react-router-dom';
import { FaPhone, FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaUniversity } from 'react-icons/fa';
import { siteInfo, whatsappLink } from '../data/site';

function TopBar() {
  return (
    <div className="topbar d-none d-md-flex">
      <div className="topbar-inner">
        <div className="topbar-left">
          <a href={siteInfo.phoneHref} className="topbar-link">
            <FaPhone className="topbar-icon" /> {siteInfo.phoneDisplay}
          </a>
          <a
            href={whatsappLink('Merhaba, RotaMarine ürünleri hakkında bilgi almak istiyorum.')}
            target="_blank"
            rel="noopener noreferrer"
            className="topbar-link"
          >
            <FaWhatsapp className="topbar-icon" /> WhatsApp Destek
          </a>
          <a href={`mailto:${siteInfo.email}`} className="topbar-link">
            <FaEnvelope className="topbar-icon" /> {siteInfo.email}
          </a>
        </div>
        <div className="topbar-right">
          <span className="topbar-link topbar-static">
            <FaMapMarkerAlt className="topbar-icon" /> {siteInfo.address}
          </span>
          <Link to="/banka-bilgileri" className="topbar-link topbar-bank">
            <FaUniversity className="topbar-icon" /> Banka Bilgileri
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
