import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { LogoMark } from './Logo';
import { pickProducts } from '../data/products';
import { whatsappLink } from '../data/site';

const slideDefs = [
  {
    eyebrow: 'Chartplotter ve Multifonksiyon Ekranlar',
    title: ['Rotanızı', 'Net Görün'],
    text: 'Raymarine, Garmin ve Furuno chartplotterlar; harita, sonar ve radarı tek ekranda toplayın.',
    category: 'gps-chartplotter',
    brands: ['Raymarine', 'Garmin', 'Furuno'],
  },
  {
    eyebrow: 'Balık Bulucu ve Sonar',
    title: ['Suyun Altını', 'Keşfedin'],
    text: 'Furuno, Lowrance, Humminbird ve Simrad balık bulucular; CHIRP ve yan tarama teknolojileri.',
    category: 'balik-bulucu',
    brands: ['Furuno', 'Lowrance', 'Humminbird', 'Simrad'],
  },
  {
    eyebrow: 'Su Üstü Radarları',
    title: ['Gece de Gündüz', 'Gibi Güvenli'],
    text: 'Katı hal ve radome radar çözümleriyle sis, karanlık ve yoğun trafikte tam kontrol.',
    category: 'su-ustu-radarlari',
    brands: ['Raymarine', 'Furuno'],
  },
  {
    eyebrow: 'Oto Pilot Sistemleri',
    title: ['Dümende', 'Siz Dinlenin'],
    text: 'Oto pilot kontrol üniteleri, pompalar ve sensörlerle rahat ve hassas seyir.',
    category: 'oto-pilotlar',
    brands: ['Raymarine', 'Simrad'],
  },
];

const slides = slideDefs
  .map((s) => ({ ...s, items: pickProducts(s.category, 3, s.brands) }))
  .filter((s) => s.items.length);

const INTERVAL = 6000;

function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (i) => setIndex((i + slides.length) % slides.length);

  useEffect(() => {
    if (paused || slides.length < 2) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section
      className="hero-slider"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      <span className="hero-watermark" aria-hidden="true">ROTAMARINE</span>

      {slides.map((s, i) => (
        <div className={`hero-slide ${i === index ? 'active' : ''}`} key={s.category} aria-hidden={i !== index}>
          <div className="section-inner hero-slide-inner">
            <div className="hero-slide-text">
              <span className="hero-brandline">
                <LogoMark size={34} /> RotaMarine
              </span>
              <span className="hero-eyebrow">{s.eyebrow}</span>
              <h1>
                {s.title[0]} <span>{s.title[1]}</span>
              </h1>
              <p>{s.text}</p>
              <div className="hero-actions">
                <Link to={`/kategori/${s.category}`} className="btn-brand btn-brand-primary" tabIndex={i === index ? 0 : -1}>
                  Ürünleri İncele <FaArrowRight />
                </Link>
                <a
                  href={whatsappLink('Merhaba, RotaMarine ürünleri hakkında bilgi almak istiyorum.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-brand btn-brand-outline"
                  tabIndex={i === index ? 0 : -1}
                >
                  <FaWhatsapp /> WhatsApp'tan Yazın
                </a>
              </div>
            </div>

            <div className="hero-tiles">
              {s.items.map((p, n) => (
                <Link to={`/urun/${p.id}`} className={`hero-tile hero-tile-${n + 1}`} key={p.id} tabIndex={i === index ? 0 : -1}>
                  <img src={p.images[0]} alt={p.name} loading={i === 0 ? 'eager' : 'lazy'} />
                  <span className="hero-tile-brand">{p.brand}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ))}

      {slides.length > 1 && (
        <>
          <button type="button" className="hero-arrow hero-arrow-prev" aria-label="Önceki" onClick={() => go(index - 1)}>
            <FaChevronLeft />
          </button>
          <button type="button" className="hero-arrow hero-arrow-next" aria-label="Sonraki" onClick={() => go(index + 1)}>
            <FaChevronRight />
          </button>
          <div className="hero-dots">
            {slides.map((s, i) => (
              <button
                type="button"
                key={s.category}
                className={i === index ? 'active' : ''}
                aria-label={`${i + 1}. slayt`}
                onClick={() => go(i)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default HeroSlider;
