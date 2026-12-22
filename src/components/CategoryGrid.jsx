import { Link } from 'react-router-dom';
import { visibleCategories as categories, getProductsByCategory } from '../data/products';
import { CategoryIcon } from '../utils/categoryIcons';

function CategoryGrid() {
  return (
    <section className="category-grid-section">
      <div className="section-inner">
        <div className="section-heading">
          <h2>Ürünler</h2>
          <p>İhtiyacınıza uygun deniz elektroniği kategorisini seçin</p>
        </div>
        <div className="category-grid">
          {categories.map((cat) => (
            <Link key={cat.slug} to={`/kategori/${cat.slug}`} className="category-tile">
              <span className="category-tile-icon">
                <CategoryIcon name={cat.icon} />
              </span>
              <span className="category-tile-name">{cat.name}</span>
              <span className="category-tile-count">{getProductsByCategory(cat.slug).length} ürün</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CategoryGrid;
