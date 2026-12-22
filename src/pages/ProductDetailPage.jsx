import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaWhatsapp, FaArrowLeft } from 'react-icons/fa';
import { getProductById } from '../data/products';
import { productWhatsappLink } from '../data/site';

function ProductDetailPage() {
  const { id } = useParams();
  const product = getProductById(id);
  const [active, setActive] = useState(0);

  if (!product) {
    return (
      <section className="page-section">
        <div className="section-inner text-center">
          <h1 className="page-title">Ürün bulunamadı</h1>
          <Link to="/urunler" className="btn-brand btn-brand-primary">
            Ürünlere Dön
          </Link>
        </div>
      </section>
    );
  }

  const productUrl = `https://rotamarine.net/urun/${id}`;

  return (
    <>
      <Helmet>
        <title>{product.name} | RotaMarine</title>
        <meta name="description" content={`${product.brand} ${product.name}. ${product.description}`} />
        <meta property="og:title" content={`${product.name} | RotaMarine`} />
        <meta property="og:description" content={product.description} />
        <meta property="og:type" content="product" />
        <meta property="og:url" content={productUrl} />
        <meta property="og:image" content={product.images?.[0]} />
        <link rel="canonical" href={productUrl} />
      </Helmet>

      <section className="page-section">
        <div className="section-inner">
          <nav className="breadcrumb-trail">
            <Link to="/">Ana Sayfa</Link> / <Link to="/urunler">Ürünler</Link> / <span>{product.name}</span>
          </nav>

          <div className="product-detail">
            <div className="product-detail-media">
              <img src={product.images?.[active] || product.images?.[0]} alt={product.name} />
              {product.images?.length > 1 && (
                <div className="product-detail-thumbs">
                  {product.images.map((src, i) => (
                    <button type="button" key={src} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
                      <img src={src} alt="" />
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="product-detail-info">
              <span className="product-card-brand">{product.brand}</span>
              <h1 className="page-title">{product.name}</h1>
              <span className="category-pill product-detail-category">{product.categoryName}</span>

              <div className="product-detail-description">
                <h5>Ürün Açıklaması</h5>
                <p>{product.description}</p>
              </div>

              <div className="product-detail-actions">
                <a
                  href={productWhatsappLink(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand btn-brand-whatsapp"
                >
                  <FaWhatsapp size={20} /> WhatsApp ile Fiyat / Stok Sor
                </a>
                <Link to="/urunler" className="btn-brand btn-brand-secondary">
                  <FaArrowLeft /> Ürünlere Dön
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetailPage;
