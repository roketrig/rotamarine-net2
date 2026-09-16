import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight } from 'react-icons/fa';
import { whatsappLink } from '../data/site';

function HeroSlider() {
  return (
    <section className="hero">
      <div className="hero-decor" aria-hidden="true">
        <span className="hero-ring hero-ring-1" />
        <span className="hero-ring hero-ring-2" />
        <span className="hero-ring hero-ring-3" />
      </div>
      <div className="section-inner hero-inner">
        <div className="hero-text">
          <span className="hero-eyebrow">Deniz Elektroniği &amp; Navigasyon</span>
          <h1>
            Tekneniz İçin <span>Profesyonel</span> Deniz Elektroniği
          </h1>
          <p>
            Radar, balık bulucu, GPS chartplotter, VHF telsiz, AIS ve daha fazlası — güvenilir
            markalar, uzman destek. Fiyat ve stok bilgisi için doğrudan WhatsApp'tan yazın.
          </p>
          <div className="hero-actions">
            <Link to="/urunler" className="btn-brand btn-brand-primary">
              Ürünleri İncele <FaArrowRight />
            </Link>
            <a
              href={whatsappLink('Merhaba, RotaMarine ürünleri hakkında bilgi almak istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand btn-brand-outline"
            >
              <FaWhatsapp /> WhatsApp'tan Yazın
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSlider;
