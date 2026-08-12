import { Navbar, Nav, NavDropdown, Badge } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';
import { FaShip, FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa';

function AppNavbar() {
  return (
    <>
      {/* Üst Bilgi Çubuğu */}
      <div className="bg-dark text-white py-2 d-none d-md-block" style={{ padding: '8px 40px', width: '100%' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
          <div style={{ display: 'flex', gap: '24px' }}>
            <span><FaPhone className="me-2" style={{ color: '#E67E22' }} />+90 (533) 215 09 15</span>
            <span><FaEnvelope className="me-2" style={{ color: '#E67E22' }} />info@rotamarine.net</span>
          </div>
          <div>
            <span><FaMapMarkerAlt className="me-2" style={{ color: '#E67E22' }} />İstanbul, Türkiye</span>
          </div>
        </div>
      </div>

      {/* Ana Navbar */}
      <Navbar expand="lg" className="bg-white shadow-sm py-3" sticky="top" style={{ padding: '12px 40px', width: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <Navbar.Brand as={Link} to="/" className="fw-bold fs-3" style={{ flexShrink: 0 }}>
            <FaShip className="me-2" style={{ color: '#E67E22' }} />
            <span className="brand-highlight">Rota</span>Marine
          </Navbar.Brand>

          <Navbar.Toggle aria-controls="navbar-nav" />

          <Navbar.Collapse
            id="navbar-nav"
            style={{
              flexGrow: 1,
              maxHeight: '80vh',
              overflowY: 'auto',
              padding: '10px 0'
            }}
          >
            <Nav className="ms-auto align-items-lg-center gap-2">
              {/* ... mevcut nav linkleri ... */}
            </Nav>
          </Navbar.Collapse>
        </div>
      </Navbar>
    </>
  );
}

export default AppNavbar;