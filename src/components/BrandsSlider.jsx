import { brands } from '../data/brands';

function BrandsSlider() {
  const track = [...brands, ...brands];

  return (
    <section className="brands-section">
      <div className="section-inner">
        <div className="section-heading">
          <span className="section-eyebrow">İş Ortaklarımız</span>
          <h2>Birlikte Çalıştığımız Markalar</h2>
        </div>
      </div>
      <div className="marquee marquee-reverse">
        <div className="marquee-track marquee-track-brands">
          {track.map((brand, i) => (
            <div className="brand-badge" key={`${brand.name}-${i}`} title={brand.name}>
              {brand.logo ? <img src={brand.logo} alt={brand.name} loading="lazy" /> : <span>{brand.name}</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSlider;
