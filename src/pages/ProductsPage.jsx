import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { products, getProductsByCategory } from '../data/products';
import { categoryBySlug, categories } from '../data/categories';
import { CategoryIcon } from '../utils/categoryIcons';
import ProductCard from '../components/ProductCard';

function ProductsPage() {
  const { category } = useParams();
  const cat = category ? categoryBySlug(category) : null;
  const list = category ? getProductsByCategory(category) : products;
  const title = cat ? cat.name : 'Tüm Ürünler';
  const pageTitle = `${title} | RotaMarine`;
  const pageDescription = cat
    ? `${cat.name} ürünlerimiz. Fiyat ve stok bilgisi için WhatsApp üzerinden bize ulaşın.`
    : 'Tüm deniz elektroniği ürünlerimiz. Fiyat ve stok bilgisi için WhatsApp üzerinden bize ulaşın.';

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <link rel="canonical" href={`https://rotamarine.net/urunler${category ? `/${category}` : ''}`} />
      </Helmet>

      <section className="page-section">
        <div className="section-inner">
          <nav className="breadcrumb-trail">
            <Link to="/">Ana Sayfa</Link> / <span>{title}</span>
          </nav>

          <div className="category-filter-bar">
            <Link to="/urunler" className={`category-pill ${!category ? 'active' : ''}`}>
              Tümü
            </Link>
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/kategori/${c.slug}`}
                className={`category-pill ${category === c.slug ? 'active' : ''}`}
              >
                <CategoryIcon name={c.icon} /> {c.name}
              </Link>
            ))}
          </div>

          <h1 className="page-title">{title}</h1>

          {list.length === 0 ? (
            <p className="empty-state">Bu kategoride henüz ürün bulunmuyor. Detaylı bilgi için WhatsApp'tan bize ulaşabilirsiniz.</p>
          ) : (
            <div className="product-grid">
              {list.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default ProductsPage;
