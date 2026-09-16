import { brands } from '../data/brands';

function BrandsSlider() {
  const track = [...brands, ...brands];

  return (
    <section className="brands-section">
      <div className="section-inner">
        <div className="section-heading">
          <h2>Yetkili Satıcısı Olduğumuz Markalar</h2>
        </div>
      </div>
      <div className="marquee marquee-reverse">
        <div className="marquee-track marquee-track-brands">
          {track.map((brand, i) => (
            <div className="brand-badge" key={`${brand}-${i}`}>
              {brand}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BrandsSlider;
