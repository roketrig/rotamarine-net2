import { FaBoxes, FaHandshake, FaWhatsapp, FaCertificate } from 'react-icons/fa';
import { products } from '../data/products';

const items = [
  { icon: FaBoxes, title: 'Geniş Ürün Yelpazesi', text: `Radardan AIS'e, ${products.length}+ ürün tek katalogda.` },
  { icon: FaCertificate, title: 'Güvenilir Markalar', text: 'Denizcilik dünyasının tanınmış markalarından ürünler.' },
  { icon: FaHandshake, title: 'Doğru Ürün Seçimi', text: 'Teknenize uygun ekipmanı birlikte belirliyoruz.' },
  { icon: FaWhatsapp, title: 'WhatsApp ile Hızlı Destek', text: 'Fiyat ve stok bilgisi tek mesaj uzağınızda.' },
];

function ValueStrip() {
  return (
    <section className="value-strip">
      <div className="section-inner value-strip-grid">
        {items.map(({ icon: Icon, title, text }) => (
          <div className="value-item" key={title}>
            <span className="value-icon">
              <Icon />
            </span>
            <div>
              <h4>{title}</h4>
              <p>{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ValueStrip;
