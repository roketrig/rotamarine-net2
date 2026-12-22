import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { getProductsByBrand } from '../data/products';

function BrandCard({ brand }) {
  const items = getProductsByBrand(brand.name);
  if (!items.length) return null;
  const covers = items.slice(0, 3);

  return (
    <Link to={`/urunler?marka=${encodeURIComponent(brand.name)}`} className="brand-card">
      <div className="brand-card-media">
        {covers.map((p, i) => (
          <span className={`brand-card-photo brand-card-photo-${i + 1}`} key={p.id}>
            <img src={p.images[0]} alt="" loading="lazy" />
          </span>
        ))}
      </div>
      <div className="brand-card-body">
        {brand.logo ? (
          <span className="brand-card-logo">
            <img src={brand.logo} alt={brand.name} loading="lazy" />
          </span>
        ) : (
          <span className="brand-card-name">{brand.name}</span>
        )}
        <p>{brand.tagline}</p>
        <span className="brand-card-meta">
          {items.length} ürün
          <span className="brand-card-arrow">
            <FaArrowRight />
          </span>
        </span>
      </div>
    </Link>
  );
}

export default BrandCard;
