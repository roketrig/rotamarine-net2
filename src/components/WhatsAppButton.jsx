import { FaWhatsapp } from 'react-icons/fa';
import { whatsappLink } from '../data/site';

function WhatsAppButton() {
  return (
    <a
      href={whatsappLink('Merhaba, RotaMarine ürünleri hakkında bilgi almak istiyorum.')}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="WhatsApp ile iletişime geçin"
    >
      <FaWhatsapp size={28} />
      <span className="d-none d-sm-inline">Hemen Danışın</span>
    </a>
  );
}

export default WhatsAppButton;
