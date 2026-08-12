import { Helmet } from 'react-helmet-async';
import { Container, Row, Col } from 'react-bootstrap';
import { FaShip, FaAnchor, FaMapMarkedAlt } from 'react-icons/fa';

function AboutPage() {
  return (
    <>
      <Helmet>
        <title>Hakkımızda | RotaMarine</title>
        <meta name="description" content="RotaMarine olarak denizcilik ekipmanları ve elektronik ürünleri konusunda uzman kadromuzla hizmet veriyoruz. Lowrance, Garmin, Humminbird yetkili satıcısı." />
        <meta property="og:title" content="Hakkımızda | RotaMarine" />
        <meta property="og:description" content="Denizcilik ekipmanları ve elektronik ürünleri konusunda uzman kadro." />
        <link rel="canonical" href="https://rotamarine.net/hakkimizda" />
      </Helmet>

      <section className="py-5" style={{ padding: '40px 40px' }}>
        <Container fluid>
          <Row className="justify-content-center">
            <Col lg={10}>
              <h2 className="text-center mb-5">Hakkımızda</h2>
              <Row className="g-4">
                <Col md={4} className="text-center">
                  <FaShip size={48} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>Denizcilikte Uzman</h5>
                  <p>Yılların deneyimi ile denizcilik ekipmanları ve elektronik ürünleri konusunda uzman kadro.</p>
                </Col>
                <Col md={4} className="text-center">
                  <FaAnchor size={48} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>Kaliteli Ürünler</h5>
                  <p>Lowrance, Garmin, Humminbird gibi dünya markalarının yetkili satıcısı ve destek noktası.</p>
                </Col>
                <Col md={4} className="text-center">
                  <FaMapMarkedAlt size={48} className="text-primary mb-3" style={{ color: '#E67E22' }} />
                  <h5>Geniş Ürün Yelpazesi</h5>
                  <p>Balık buluculardan çapalara, navigasyon cihazlarından güvenlik ekipmanlarına geniş ürün gamı.</p>
                </Col>
              </Row>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default AboutPage;