import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import BrandCard from './BrandCard';
import { brands } from '../data/brands';

function BrandShowcase({ limit, showAllLink = true }) {
  const list = limit ? brands.slice(0, limit) : brands;

  return (
    <section className="brand-showcase">
      <div className="section-inner">
        <div className="section-heading">
          <span className="section-eyebrow">Markalarımız</span>
          <h2>Güvenilir Teknolojiler, Daha İyi Bir Deniz Deneyimi</h2>
          <p>Denizcilik dünyasının lider markalarından profesyonel çözümler sunuyoruz.</p>
        </div>
        <div className="brand-card-grid">
          {list.map((b) => (
            <BrandCard key={b.name} brand={b} />
          ))}
        </div>
        {showAllLink && limit && (
          <div className="section-more">
            <Link to="/markalar" className="btn-brand btn-brand-dark">
              Tüm Markaları Gör <FaArrowRight />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}

export default BrandShowcase;
