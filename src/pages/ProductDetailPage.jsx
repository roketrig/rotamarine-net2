import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Container, Row, Col, Card, Badge, Button, Spinner, Breadcrumb } from 'react-bootstrap';
import { db } from '../firebase/config';
import { doc, getDoc } from 'firebase/firestore';
import { FaWhatsapp, FaArrowLeft } from 'react-icons/fa';

function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const docRef = doc(db, "products", id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProduct({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("Ürün bulunamadı!");
        }
      } catch (error) {
        console.error("Ürün detayı yüklenirken hata:", error);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Ürün detayı yükleniyor...</p>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="text-center py-5">
        <h3>Ürün bulunamadı!</h3>
        <Link to="/urunler">Ürünlere Dön</Link>
      </Container>
    );
  }

  const whatsappMessage = `Merhaba, ${product.name} ürünü hakkında detaylı bilgi almak istiyorum.`;
  const productUrl = `https://rotamarine.net/urun/${id}`;

  return (
    <>
      <Helmet>
        <title>{product.name} | RotaMarine</title>
        <meta name="description" content={`${product.name} - ${product.brand} marka, ${product.price} TL. ${product.description || 'Detaylı bilgi için tıklayın.'}`} />
        <meta name="keywords" content={`${product.name}, ${product.brand}, ${product.category}, denizcilik, balık bulucu, çapa, elektronik`} />
        <meta property="og:title" content={`${product.name} | RotaMarine`} />
        <meta property="og:description" content={`${product.brand} ${product.name}, ${product.price} TL. ${product.description?.substring(0, 100) || ''}`} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={productUrl} />
        <meta property="og:image" content={product.images?.[0] || 'https://rotamarine.net/default-image.jpg'} />
        <meta property="og:site_name" content="RotaMarine" />
        <link rel="canonical" href={productUrl} />
        
        {/* Yapılandırılmış Veri (JSON-LD) - Ürün için */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": product.name,
            "description": product.description || `${product.brand} ${product.name} ürünü.`,
            "brand": {
              "@type": "Brand",
              "name": product.brand
            },
            "offers": {
              "@type": "Offer",
              "price": product.price,
              "priceCurrency": "TRY",
              "availability": product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
              "url": productUrl
            },
            "image": product.images?.[0] || 'https://rotamarine.net/default-image.jpg',
            "category": product.category
          })}
        </script>
      </Helmet>

      <section className="py-5" style={{ padding: '40px 40px' }}>
        <Container fluid>
          <Breadcrumb className="mb-4">
            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/" }}>Ana Sayfa</Breadcrumb.Item>
            <Breadcrumb.Item linkAs={Link} linkProps={{ to: "/urunler" }}>Ürünler</Breadcrumb.Item>
            <Breadcrumb.Item active>{product.name}</Breadcrumb.Item>
          </Breadcrumb>

          <Row>
            <Col md={6} className="mb-4">
              <Card className="border-0 shadow-sm">
                <Card.Img 
                  src={product.images?.[0] || "https://picsum.photos/seed/default/600/400"} 
                  alt={product.name}
                  style={{ height: '400px', objectFit: 'cover', borderRadius: '12px' }}
                />
              </Card>
            </Col>
            <Col md={6}>
              <h2 className="display-6 fw-bold">{product.name}</h2>
              <div className="d-flex flex-wrap gap-2 mb-3">
                <Badge bg="secondary" style={{ fontSize: '1rem' }}>{product.brand}</Badge>
                <Badge bg="info" style={{ fontSize: '1rem' }}>{product.category}</Badge>
              </div>
              
              <h3 className="price-tag display-6 mb-4">{product.price} TL</h3>
              
              <div className="mb-4">
                <h5>Ürün Açıklaması</h5>
                <p style={{ whiteSpace: 'pre-wrap' }}>{product.description || 'Açıklama bulunmuyor.'}</p>
              </div>

              <div className="d-flex gap-3 flex-wrap">
                <Button 
                  variant="success" 
                  size="lg"
                  href={`https://wa.me/905332150915?text=${encodeURIComponent(whatsappMessage)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5"
                >
                  <FaWhatsapp className="me-2" size={24} /> WhatsApp ile Fiyat Sor
                </Button>
                <Button 
                  variant="outline-secondary" 
                  size="lg"
                  as={Link}
                  to="/urunler"
                >
                  <FaArrowLeft className="me-2" /> Ürünlere Dön
                </Button>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
    </>
  );
}

export default ProductDetailPage;