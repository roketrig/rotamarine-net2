import { Helmet } from 'react-helmet-async';
import HeroSlider from '../components/HeroSlider';
import FeaturedProducts from '../components/FeaturedProducts';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { FaTruck, FaShieldAlt, FaHeadset, FaUndo } from 'react-icons/fa';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>RotaMarine | Denizcilik Ekipmanları ve Elektronik Ürünler</title>
        <meta name="description" content="Lowrance, Garmin, Humminbird balık bulucu, çapa, deniz elektroniği ve güvenlik ekipmanları. Profesyonel denizcilik ürünleri uygun fiyatlarla." />
        <meta name="keywords" content="balık bulucu, çapa, deniz elektroniği, garmin, lowrance, humminbird, denizcilik ekipmanları" />
        <meta property="og:title" content="RotaMarine | Denizcilik Ekipmanları ve Elektronik Ürünler" />
        <meta property="og:description" content="Profesyonel denizcilik ürünleri, balık bulucular, çapalar ve elektronik ekipmanlar." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rotamarine.net" />
        <meta property="og:image" content="https://rotamarine.net/og-image.jpg" />
        <link rel="canonical" href="https://rotamarine.net" />
      </Helmet>

      <HeroSlider />
      <FeaturedProducts />

      {/* Hizmetler Bölümü */}
      <section className="py-5" style={{ padding: '60px 40px', width: '100%' }}>
        <Container fluid>
          <Row style={{ margin: 0 }}>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <FaTruck size={40} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>Hızlı Kargo</h5>
                  <p className="text-muted small">Tüm Türkiye'ye hızlı teslimat</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <FaShieldAlt size={40} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>Güvenli Alışveriş</h5>
                  <p className="text-muted small">%100 güvenli ödeme altyapısı</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <FaHeadset size={40} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>7/24 Destek</h5>
                  <p className="text-muted small">Uzman ekibimiz her zaman yanınızda</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center mb-4">
              <Card className="border-0 shadow-sm h-100">
                <Card.Body>
                  <FaUndo size={40} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>Kolay İade</h5>
                  <p className="text-muted small">30 gün içinde ücretsiz iade</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default HomePage;