import { Link } from 'react-router-dom';
import { FaWhatsapp } from 'react-icons/fa';
import { productWhatsappLink } from '../data/site';

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <Link to={`/urun/${product.id}`} className="product-card-media">
        <img src={product.images?.[0]} alt={product.name} loading="lazy" />
      </Link>
      <div className="product-card-body">
        <span className="product-card-brand">{product.brand}</span>
        <Link to={`/urun/${product.id}`} className="product-card-title">
          {product.name}
        </Link>
        <a
          href={productWhatsappLink(product)}
          target="_blank"
          rel="noopener noreferrer"
          className="product-card-whatsapp"
        >
          <FaWhatsapp /> WhatsApp'tan Sor
        </a>
      </div>
    </div>
  );
}

export default ProductCard;
