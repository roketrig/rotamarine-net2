import { getFeaturedProducts } from '../data/products';
import ProductCard from './ProductCard';

function ProductSlider() {
  const featured = getFeaturedProducts();
  const track = [...featured, ...featured]; // sorunsuz döngü için ikiye katla

  return (
    <section className="slider-section">
      <div className="section-inner">
        <div className="section-heading">
          <h2>Öne Çıkan Ürünler</h2>
          <p>Sık tercih edilen ürünlerimizden bazıları</p>
        </div>
      </div>
      <div className="marquee">
        <div className="marquee-track marquee-track-products">
          {track.map((p, i) => (
            <div className="marquee-item" key={`${p.id}-${i}`}>
              <ProductCard product={p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductSlider;
