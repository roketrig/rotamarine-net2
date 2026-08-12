import { Row, Col } from 'react-bootstrap';
import { FaShip, FaFacebook, FaInstagram, FaYoutube, FaTwitter, FaEnvelope } from 'react-icons/fa';

function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto" style={{ padding: '40px 40px 20px', width: '100%' }}>
      <Row style={{ margin: 0 }}>
        <Col md={4} className="mb-3">
          <h5>
            <FaShip className="me-2" style={{ color: '#E67E22' }} />
            RotaMarine
          </h5>
          <p className="text-white-50 small">
            Denizcilik ekipmanları ve elektronik ürünleri konusunda uzman.
          </p>
        </Col>
        
        <Col md={4} className="mb-3">
          <h5>Hızlı Bağlantılar</h5>
          <ul className="list-unstyled small">
            <li><a href="/hakkimizda" className="text-white-50 text-decoration-none">Hakkımızda</a></li>
            <li><a href="/urunler" className="text-white-50 text-decoration-none">Ürünler</a></li>
            <li><a href="/iletisim" className="text-white-50 text-decoration-none">İletişim</a></li>
          </ul>
        </Col>
        
        <Col md={4} className="mb-3">
          <h5>Bizi Takip Edin</h5>
          <div className="d-flex gap-3 fs-4">
            <a href="#" className="text-white-50"><FaFacebook /></a>
            <a href="#" className="text-white-50"><FaInstagram /></a>
            <a href="#" className="text-white-50"><FaYoutube /></a>
            <a href="#" className="text-white-50"><FaTwitter /></a>
          </div>
          <p className="mt-3 text-white-50 small">
            <FaEnvelope className="me-2" style={{ color: '#E67E22' }} />
            info@rotamarine.net
          </p>
        </Col>
      </Row>
      
      <hr className="border-secondary" />
      
      <div className="text-center text-white-50 small">
        © {new Date().getFullYear()} RotaMarine - Tüm hakları saklıdır.
      </div>
    </footer>
  );
}

export default Footer;