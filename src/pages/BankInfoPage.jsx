import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaUniversity, FaWhatsapp, FaExclamationTriangle } from 'react-icons/fa';
import { bankAccounts, whatsappLink } from '../data/site';

function BankInfoPage() {
  return (
    <>
      <Helmet>
        <title>Banka Bilgileri | RotaMarine</title>
        <meta name="description" content="RotaMarine banka hesap ve IBAN bilgileri." />
        <link rel="canonical" href="https://rotamarine.net/banka-bilgileri" />
      </Helmet>

      <section className="page-section">
        <div className="section-inner">
          <nav className="breadcrumb-trail">
            <Link to="/">Ana Sayfa</Link> / <span>Banka Bilgileri</span>
          </nav>

          <h1 className="page-title">Banka Hesap Bilgilerimiz</h1>
          <p className="page-subtitle">
            Sipariş sonrası ödemelerinizi aşağıdaki hesaplardan birine yapabilirsiniz. Ödeme yaptıktan
            sonra lütfen dekontu WhatsApp üzerinden bize iletin.
          </p>

          <div className="bank-notice">
            <FaExclamationTriangle />
            <span>
              Aşağıdaki bilgiler yer tutucudur (örnek). Gerçek IBAN bilgileri eklenene kadar ödeme
              yapmadan önce lütfen WhatsApp üzerinden hesap bilgisini teyit ettirin.
            </span>
          </div>

          <div className="bank-list">
            {bankAccounts.map((acc, i) => (
              <div className="bank-card" key={i}>
                <div className="bank-card-icon">
                  <FaUniversity />
                </div>
                <div className="bank-card-body">
                  <h3>{acc.bank}</h3>
                  <p className="bank-card-holder">{acc.accountHolder}</p>
                  <p className="bank-card-iban">
                    {acc.iban} <span className="bank-card-currency">{acc.currency}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="bank-cta">
            <a
              href={whatsappLink('Merhaba, ödeme için banka hesap bilgilerini teyit etmek istiyorum.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand btn-brand-whatsapp"
            >
              <FaWhatsapp size={20} /> WhatsApp'tan Teyit Al
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default BankInfoPage;
