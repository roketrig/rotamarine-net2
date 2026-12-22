import { useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FaChevronRight, FaBars } from 'react-icons/fa';
import { products, visibleCategories as categories, getProductsByCategory } from '../data/products';
import { categoryBySlug } from '../data/categories';
import { CategoryIcon } from '../utils/categoryIcons';
import ProductCard from '../components/ProductCard';

const PAGE_SIZE = 24;

function ProductsPage() {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const brandParam = searchParams.get('marka');

  const cat = category ? categoryBySlug(category) : null;
  const categoryList = category ? getProductsByCategory(category) : products;
  const title = cat ? cat.name : brandParam ? `${brandParam} Ürünleri` : 'Tüm Ürünler';
  const pageTitle = `${title} | RotaMarine`;
  const pageDescription = cat
    ? `${cat.name} ürünlerimiz. Fiyat ve stok bilgisi için WhatsApp üzerinden bize ulaşın.`
    : 'Tüm deniz elektroniği ürünlerimiz. Fiyat ve stok bilgisi için WhatsApp üzerinden bize ulaşın.';

  const [selectedBrands, setSelectedBrands] = useState(brandParam ? [brandParam] : []);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [visible, setVisible] = useState(PAGE_SIZE);

  useEffect(() => {
    setSelectedBrands(brandParam ? [brandParam] : []);
    setSidebarOpen(false);
    setVisible(PAGE_SIZE);
  }, [category, brandParam]);

  const brandsInCategory = useMemo(() => {
    const counts = {};
    categoryList.forEach((p) => (counts[p.brand] = (counts[p.brand] || 0) + 1));
    return Object.entries(counts).sort((a, b) => a[0].localeCompare(b[0], 'tr'));
  }, [categoryList]);

  const toggleBrand = (brand) => {
    setVisible(PAGE_SIZE);
    setSelectedBrands((prev) => (prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]));
  };

  const list = selectedBrands.length ? categoryList.filter((p) => selectedBrands.includes(p.brand)) : categoryList;

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <link rel="canonical" href={`https://rotamarine.net/${category ? `kategori/${category}` : 'urunler'}`} />
      </Helmet>

      <section className="page-section">
        <div className="section-inner">
          <nav className="breadcrumb-trail">
            <Link to="/">Ana Sayfa</Link> <FaChevronRight size={10} /> <span>{title}</span>
          </nav>

          <button type="button" className="sidebar-toggle-mobile" onClick={() => setSidebarOpen((v) => !v)}>
            <FaBars /> Kategoriler ve Filtreler
          </button>

          <div className="shop-layout">
            <aside className={`shop-sidebar ${sidebarOpen ? 'open' : ''}`}>
              <div className="sidebar-box">
                <h3 className="sidebar-box-title">Kategoriler</h3>
                <ul className="sidebar-list">
                  <li>
                    <Link to="/urunler" className={!category ? 'active' : ''}>
                      Tüm Ürünler
                    </Link>
                  </li>
                  {categories.map((c) => (
                    <li key={c.slug}>
                      <Link to={`/kategori/${c.slug}`} className={category === c.slug ? 'active' : ''}>
                        <CategoryIcon name={c.icon} /> {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {brandsInCategory.length > 0 && (
                <div className="sidebar-box">
                  <h3 className="sidebar-box-title">Marka</h3>
                  <ul className="sidebar-list sidebar-list-checkbox">
                    {brandsInCategory.map(([brand, count]) => (
                      <li key={brand}>
                        <label>
                          <input
                            type="checkbox"
                            checked={selectedBrands.includes(brand)}
                            onChange={() => toggleBrand(brand)}
                          />
                          <span>{brand}</span>
                          <em>{count}</em>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>

            <div className="shop-content">
              <div className="shop-content-header">
                <h1 className="page-title">{title}</h1>
                <span className="shop-result-count">{list.length} ürün</span>
              </div>

              {list.length === 0 ? (
                <p className="empty-state">
                  Bu kategoride/filtrede henüz ürün bulunmuyor. Detaylı bilgi için WhatsApp'tan bize ulaşabilirsiniz.
                </p>
              ) : (
                <>
                  <div className="product-grid">
                    {list.slice(0, visible).map((p) => (
                      <ProductCard key={p.id} product={p} />
                    ))}
                  </div>
                  {visible < list.length && (
                    <div className="section-more">
                      <button type="button" className="btn-brand btn-brand-dark" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                        Daha Fazla Göster ({list.length - visible})
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductsPage;
