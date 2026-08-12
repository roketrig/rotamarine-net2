import { useState, useEffect } from 'react';
import { Row, Col, Card, Badge, Button } from 'react-bootstrap';
import { db } from '../firebase/config';
import { collection, getDocs, query, limit } from 'firebase/firestore';
import { FaStar } from 'react-icons/fa';

function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const q = query(collection(db, "products"), limit(4));
        const querySnapshot = await getDocs(q);
        const productList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProducts(productList);
        setLoading(false);
      } catch (error) {
        console.error("Ürünler yüklenirken hata:", error);
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  if (loading) {
    return <div className="text-center py-5" style={{ padding: '0 40px', width: '100%' }}>Öne çıkan ürünler yükleniyor...</div>;
  }

  return (
    <section className="py-5 bg-light" style={{ padding: '60px 40px', width: '100%' }}>
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">🌟 Öne Çıkan Ürünler</h2>
        <p className="text-muted">En popüler ve en çok tercih edilen ürünlerimiz</p>
      </div>
      <Row style={{ margin: 0 }}>
        {products.map((product) => (
          <Col key={product.id} xs={6} sm={6} md={4} lg={3} className="mb-4">

            <Card className="h-100 shadow-sm border-0 product-card">
              <div className="position-relative">
                <Card.Img 
                  variant="top" 
                  src={product.images?.[0] || "https://via.placeholder.com/300x200?text=Ürün+Görseli"}
                  style={{ height: '220px', objectFit: 'cover' }}
                />
                <Badge 
                  bg="warning" 
                  className="position-absolute top-0 end-0 m-2"
                  style={{ fontSize: '0.8rem' }}
                >
                  <FaStar className="me-1" /> Öne Çıkan
                </Badge>
              </div>
              <Card.Body>
                <Card.Title style={{ fontSize: '1rem' }}>{product.name}</Card.Title>
                <div className="d-flex flex-wrap gap-1 mb-2">
                  <Badge bg="secondary">{product.brand}</Badge>
                  <Badge bg="info">{product.category}</Badge>
                </div>
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="text-primary mb-0 price-tag">{product.price} TL</h5>
                  <Button variant="outline-primary" size="sm" href={`/urun/${product.id}`}>
                    Detay
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
      <div className="text-center mt-4">
        <Button variant="primary" size="lg" href="/urunler">
          Tüm Ürünleri Gör
        </Button>
      </div>
    </section>
  );
}

export default FeaturedProducts;