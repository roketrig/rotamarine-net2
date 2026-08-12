import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Container, Row, Col, Card, Badge, Button, Spinner } from 'react-bootstrap';
import { db } from '../firebase/config';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { FaWhatsapp } from 'react-icons/fa';

function ProductsPage() {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('Tüm Ürünler');

  // Kategori isimleri
  const categoryNames = {
    'balik-bulucu': 'Balık Bulucular',
    'capa': 'Çapalar',
    'elektronik': 'Deniz Elektroniği',
    'guvenlik': 'Güvenlik Ekipmanları',
    'aydinlatma': 'Aydınlatma'
  };

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        let q;
        let pageTitle = 'Tüm Ürünler';
        let pageDescription = 'Tüm denizcilik ürünlerimizi inceleyin. Balık bulucu, çapa, elektronik ve güvenlik ekipmanları.';
        
        if (category && categoryNames[category]) {
          q = query(collection(db, "products"), where("category", "==", category));
          pageTitle = categoryNames[category];
          pageDescription = `${categoryNames[category]} ürünlerimiz. Kaliteli ve uygun fiyatlı denizcilik ekipmanları.`;
          setTitle(pageTitle);
        } else {
          q = collection(db, "products");
          setTitle('Tüm Ürünler');
        }
        
        const querySnapshot = await getDocs(q);
        const productList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productList);
        
        // Helmet için state güncellemesi (sayfa başlığı için)
        document.title = `RotaMarine | ${pageTitle}`;
        
      } catch (error) {
        console.error("Ürünler yüklenirken hata:", error);
      }
      setLoading(false);
    };
    fetchProducts();
  }, [category]);

  // Sayfa başlığı ve açıklaması
  const pageTitle = category ? `${categoryNames[category] || category} | RotaMarine` : 'Tüm Ürünler | RotaMarine';
  const pageDescription = category 
    ? `${categoryNames[category] || category} ürünlerimiz. Profesyonel denizcilik ekipmanları uygun fiyatlarla.` 
    : 'Tüm denizcilik ürünlerimiz. Balık bulucu, çapa, elektronik ve güvenlik ekipmanları.';

  if (loading) {
    return (
      <Container className="text-center py-5">
        <Spinner animation="border" variant="primary" />
        <p className="mt-3">Ürünler yükleniyor...</p>
      </Container>
    );
  }

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <link rel="canonical" href={`https://rotamarine.net/urunler${category ? `/kategori/${category}` : ''}`} />
      </Helmet>

      <section className="py-5" style={{ padding: '40px 40px' }}>
        <Container fluid>
          <h2 className="text-center mb-4">{title}</h2>
          {products.length === 0 ? (
            <p className="text-center">Bu kategoride henüz ürün bulunmuyor.</p>
          ) : (
            <Row>
              {products.map((product) => (
                <Col key={product.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
                  <Card className="h-100 shadow-sm border-0 product-card">
                    <Link to={`/urun/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                      <Card.Img 
                        variant="top" 
                        src={product.images?.[0] || "https://picsum.photos/seed/default/600/400"}
                        style={{ height: '200px', objectFit: 'cover' }}
                      />
                      <Card.Body>
                        <Card.Title style={{ fontSize: '1rem', color: '#1A1A1A' }}>{product.name}</Card.Title>
                        <div className="d-flex flex-wrap gap-1 mb-2">
                          <Badge bg="secondary">{product.brand}</Badge>
                          <Badge bg="info">{product.category}</Badge>
                        </div>
                        <div className="d-flex justify-content-between align-items-center">
                          <h5 className="price-tag mb-0">{product.price} TL</h5>
                        </div>
                      </Card.Body>
                    </Link>
                    <Card.Footer className="bg-white border-0 pt-0">
                      <Button 
                        variant="success" 
                        size="sm" 
                        className="w-100"
                        href={`https://wa.me/905332150915?text=Merhaba, ${product.name} ürünü hakkında bilgi almak istiyorum.`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaWhatsapp className="me-2" /> WhatsApp ile Sor
                      </Button>
                    </Card.Footer>
                  </Card>
                </Col>
              ))}
            </Row>
          )}
        </Container>
      </section>
    </>
  );
}

export default ProductsPage;