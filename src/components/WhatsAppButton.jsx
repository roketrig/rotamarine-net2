import { FaWhatsapp } from 'react-icons/fa';

function WhatsAppButton() {
  // Müşterinin WhatsApp numarasını formatlı ekleyin (ülke kodu ile, başında 0 olmadan)
  const phoneNumber = '905332150915'; // Örnek: 90 533 215 09 15
  const message = 'Merhaba, RotaMarine ürünleri hakkında bilgi almak istiyorum.';

  const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      style={{
        position: 'fixed',
        bottom: '30px',
        right: '30px',
        backgroundColor: '#25D366',
        color: '#fff',
        borderRadius: '50px',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
        zIndex: 1000,
        textDecoration: 'none',
        fontWeight: '600',
        fontSize: '18px',
        transition: 'all 0.3s ease',
        border: 'none',
        cursor: 'pointer'
      }}
      onMouseEnter={(e) => {
        e.target.style.transform = 'scale(1.05)';
        e.target.style.boxShadow = '0 8px 30px rgba(37, 211, 102, 0.6)';
      }}
      onMouseLeave={(e) => {
        e.target.style.transform = 'scale(1)';
        e.target.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.4)';
      }}
    >
      <FaWhatsapp size={28} />
      <span className="d-none d-sm-inline">Hemen Danışın</span>
    </a>
  );
}

export default WhatsAppButton;