import { Carousel, Row, Col, Button } from 'react-bootstrap';
import { FaArrowRight } from 'react-icons/fa';

const slides = [
  {
    id: 1,
    title: "Profesyonel Balık Bulucular",
    subtitle: "Lowrance, Garmin, Humminbird en yeni modeller",
    cta: "Keşfet",
    link: "/kategori/balik-bulucu",
    bgColor: "linear-gradient(135deg, #006994 0%, #004d73 100%)",
    image: "https://via.placeholder.com/800x400/006994/ffffff?text=Balik+Bulucu"
  },
  {
    id: 2,
    title: "Kaliteli Çapalar ve Zincirler",
    subtitle: "Delta, Bruce, Danforth her ihtiyaca uygun",
    cta: "İncele",
    link: "/kategori/capa",
    bgColor: "linear-gradient(135deg, #2c3e50 0%, #1a252f 100%)",
    image: "https://via.placeholder.com/800x400/2c3e50/ffffff?text=Capa+ve+Zincir"
  },
  {
    id: 3,
    title: "Deniz Elektroniği & Navigasyon",
    subtitle: "GPS, Radar, Chartplotter en son teknoloji",
    cta: "Ürünlere Git",
    link: "/kategori/elektronik",
    bgColor: "linear-gradient(135deg, #1a237e 0%, #0d1445 100%)",
    image: "https://via.placeholder.com/800x400/1a237e/ffffff?text=Deniz+Elektronigi"
  }
];

function HeroSlider() {
  return (
    <Carousel
      fade
      indicators={false}
      controls
      className="shadow-lg hero-slider"
      interval={5000}
    >
      {slides.map((slide) => (
        <Carousel.Item key={slide.id}>
          <div
            style={{
              background: slide.bgColor,
              minHeight: '450px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '60px 40px',
              width: '100%'
            }}
          >
            <Row
              className="align-items-center text-white"
              style={{
                width: '100%',
                margin: 0,
                maxWidth: '1400px'
              }}
            >
              <Col md={7} className="p-4 p-md-5 text-center text-md-start">
                <h1 className="display-3 fw-bold mb-3">{slide.title}</h1>
                <p className="lead mb-4">{slide.subtitle}</p>
                <Button
                  variant="light"
                  size="lg"
                  href={slide.link}
                  className="fw-semibold px-4"
                >
                  {slide.cta} <FaArrowRight className="ms-2" />
                </Button>
              </Col>
              <Col md={5} className="d-none d-md-block text-center">
                <img
                  src={slide.image}
                  alt={slide.title}
                  style={{
                    maxHeight: '280px',
                    width: 'auto',
                    borderRadius: '16px',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
                    maxWidth: '100%'
                  }}
                />
              </Col>
            </Row>
          </div>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HeroSlider;