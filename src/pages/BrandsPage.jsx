import { Helmet } from 'react-helmet-async';
import { FaWhatsapp } from 'react-icons/fa';
import BrandShowcase from '../components/BrandShowcase';
import ValueStrip from '../components/ValueStrip';
import { whatsappLink } from '../data/site';

function BrandsPage() {
  return (
    <>
      <Helmet>
        <title>Markalar | RotaMarine</title>
        <meta
          name="description"
          content="RotaMarine'de bulunan deniz elektroniği markaları: Raymarine, Furuno, Garmin, Simrad, Lowrance, Humminbird, Airmar, Victron ve daha fazlası."
        />
        <link rel="canonical" href="https://rotamarine.net/markalar" />
      </Helmet>

      <section className="page-hero">
        <div className="section-inner">
          <div className="page-hero-card">
            <span className="hero-eyebrow">Deniz Teknolojilerinde</span>
            <h1>
              Dünya Markaları, <span>Tek Adreste.</span>
            </h1>
            <p>
              RotaMarine; navigasyon, haberleşme ve güvenlik teknolojilerinde tanınmış markaların ürünlerini
              denizcilerle buluşturur.
            </p>
            <div className="hero-actions">
              <a href="#markalar" className="btn-brand btn-brand-primary">
                Tüm Markaları Gör
              </a>
              <a
                href={whatsappLink('Merhaba, markalarınız hakkında bilgi almak istiyorum.')}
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

      <div id="markalar">
        <BrandShowcase />
      </div>
      <ValueStrip />
    </>
  );
}

export default BrandsPage;
