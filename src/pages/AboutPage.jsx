import { Helmet } from 'react-helmet-async';
import { Row, Col } from 'react-bootstrap';
import { FaShip, FaAnchor, FaMapMarkedAlt } from 'react-icons/fa';

function AboutPage() {
  return (
    <>
      <Helmet>
        <title>Hakkımızda | RotaMarine</title>
        <meta
          name="description"
          content="RotaMarine olarak deniz elektroniği ve navigasyon ekipmanları konusunda uzman kadromuzla hizmet veriyoruz."
        />
        <meta property="og:title" content="Hakkımızda | RotaMarine" />
        <meta property="og:description" content="Deniz elektroniği ve navigasyon ekipmanları konusunda uzman kadro." />
        <link rel="canonical" href="https://rotamarine.net/hakkimizda" />
      </Helmet>

      <section className="page-section">
        <div className="section-inner">
          <h1 className="page-title text-center">Hakkımızda</h1>
          <Row className="g-4 justify-content-center about-cards">
            <Col md={4} className="text-center">
              <FaShip size={44} className="about-icon" />
              <h5>Denizcilikte Uzman</h5>
              <p>Yılların deneyimi ile deniz elektroniği ve navigasyon ekipmanları konusunda uzman kadro.</p>
            </Col>
            <Col md={4} className="text-center">
              <FaAnchor size={44} className="about-icon" />
              <h5>Kaliteli Ürünler</h5>
              <p>Garmin, Furuno, Simrad, Raymarine gibi dünya markalarının yetkili satıcısı ve destek noktası.</p>
            </Col>
            <Col md={4} className="text-center">
              <FaMapMarkedAlt size={44} className="about-icon" />
              <h5>Geniş Ürün Yelpazesi</h5>
              <p>Radardan balık buluculara, GPS chartplotterdan AIS transponderlere geniş ürün gamı.</p>
            </Col>
          </Row>
        </div>
      </section>
    </>
  );
}

export default AboutPage;
