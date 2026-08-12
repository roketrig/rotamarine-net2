import { Helmet } from 'react-helmet-async';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock } from 'react-icons/fa';

function ContactPage() {
  return (
    <>
      <Helmet>
        <title>İletişim | RotaMarine</title>
        <meta name="description" content="RotaMarine ile iletişime geçin. Balık bulucu, çapa, deniz elektroniği ve güvenlik ekipmanları hakkında bilgi alın." />
        <meta property="og:title" content="İletişim | RotaMarine" />
        <meta property="og:description" content="Denizcilik ürünleri hakkında bilgi almak için bize ulaşın." />
        <link rel="canonical" href="https://rotamarine.net/iletisim" />
      </Helmet>

      <section className="py-5" style={{ padding: '40px 40px' }}>
        <Container fluid>
          <h2 className="text-center mb-5">İletişim</h2>
          <Row>
            <Col md={6} className="mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="p-4">
                  <h4>Bize Ulaşın</h4>
                  <hr />
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <FaPhone size={24} style={{ color: '#E67E22' }} />
                    <span>+90 (533) 215 09 15</span>
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <FaWhatsapp size={24} style={{ color: '#25D366' }} />
                    <a href="https://wa.me/905332150915" target="_blank" rel="noopener noreferrer">
                      +90 (533) 215 09 15 (WhatsApp)
                    </a>
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <FaEnvelope size={24} style={{ color: '#E67E22' }} />
                    <span>info@rotamarine.net</span>
                  </div>
                  <div className="d-flex align-items-center gap-3 mb-3">
                    <FaMapMarkerAlt size={24} style={{ color: '#E67E22' }} />
                    <span>İstanbul, Türkiye</span>
                  </div>
                  <div className="d-flex align-items-center gap-3">
                    <FaClock size={24} style={{ color: '#E67E22' }} />
                    <span>Hafta içi: 09:00 - 18:00</span>
                  </div>
                </Card.Body>
              </Card>
            </Col>
            <Col md={6} className="mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body className="p-4">
                  <h4>Hızlı İletişim</h4>
                  <hr />
                  <p>Ürünlerimiz hakkında detaylı bilgi almak, fiyat sormak veya danışmanlık hizmetimizden faydalanmak için bizi arayabilir veya WhatsApp üzerinden mesaj gönderebilirsiniz.</p>
                  <Button 
                    variant="success" 
                    size="lg" 
                    className="w-100 mt-3"
                    href="https://wa.me/905332150915?text=Merhaba, RotaMarine iletişim sayfasından yazıyorum."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FaWhatsapp className="me-2" size={24} /> WhatsApp ile Yazın
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default ContactPage;