import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Row, Col } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, FaUniversity } from 'react-icons/fa';
import { siteInfo, whatsappLink } from '../data/site';

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>İletişim | RotaMarine</title>
        <meta
          name="description"
          content="RotaMarine ile iletişime geçin. Deniz elektroniği ürünleri hakkında bilgi alın."
        />
        <meta property="og:title" content="İletişim | RotaMarine" />
        <meta property="og:description" content="Deniz elektroniği ürünleri hakkında bilgi almak için bize ulaşın." />
        <link rel="canonical" href="https://rotamarine.net/iletisim" />
      </Helmet>

      <section className="page-section">
        <div className="section-inner">
          <h1 className="page-title text-center">İletişim</h1>
          <Row className="g-4">
            <Col md={6}>
              <div className="contact-card">
                <h4>Bize Ulaşın</h4>
                <hr />
                <div className="contact-row">
                  <FaPhone /> <a href={siteInfo.phoneHref}>{siteInfo.phoneDisplay}</a>
                </div>
                <div className="contact-row">
                  <FaWhatsapp className="whatsapp-color" />
                  <a href={whatsappLink('Merhaba, RotaMarine iletişim sayfasından yazıyorum.')} target="_blank" rel="noopener noreferrer">
                    {siteInfo.phoneDisplay} (WhatsApp)
                  </a>
                </div>
                <div className="contact-row">
                  <FaEnvelope /> <span>{siteInfo.email}</span>
                </div>
                <div className="contact-row">
                  <FaMapMarkerAlt /> <span>{siteInfo.address}</span>
                </div>
                <div className="contact-row">
                  <FaClock /> <span>{siteInfo.workingHours}</span>
                </div>
                <div className="contact-row">
                  <FaUniversity /> <Link to="/banka-bilgileri">Banka Bilgilerimiz</Link>
                </div>
              </div>
            </Col>
            <Col md={6}>
              <div className="contact-card">
                <h4>Hızlı İletişim</h4>
                <hr />
                <p>
                  Ürünlerimiz hakkında detaylı bilgi almak, fiyat sormak veya danışmanlık hizmetimizden
                  faydalanmak için bizi arayabilir veya WhatsApp üzerinden mesaj gönderebilirsiniz.
                </p>
                <a
                  href={whatsappLink('Merhaba, RotaMarine iletişim sayfasından yazıyorum.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand btn-brand-whatsapp w-100 justify-content-center"
                >
                  <FaWhatsapp size={20} /> WhatsApp ile Yazın
                </a>
              </div>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}

export default ContactPage;
