// Site geneli iletişim / işletme bilgileri. Gerçek bilgiler geldiğinde
// sadece bu dosyayı güncellemeniz yeterli, başka hiçbir yeri değiştirmenize gerek yok.
export const siteInfo = {
  name: 'RotaMarine',
  phoneDisplay: '+90 (533) 215 09 15',
  phoneHref: 'tel:+905332150915',
  whatsappNumber: '905332150915',
  email: 'info@rotamarine.net',
  address: 'İstanbul, Türkiye',
  workingHours: 'Hafta içi 09:00 - 18:00',
  instagram: '#',
  facebook: '#',
  youtube: '#',
};

export function whatsappLink(message) {
  return `https://wa.me/${siteInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function productWhatsappLink(product) {
  const url = `${window.location.origin}/urun/${product.id}`;
  const message = `Merhaba, "${product.name}" ürünü hakkında bilgi almak istiyorum.\n${url}`;
  return whatsappLink(message);
}

// NOT: Aşağıdaki IBAN bilgileri yer tutucudur (placeholder). Gerçek banka/IBAN
// bilgilerinizi bize iletmediniz; hazır olduğunuzda bu listeyi güncelleyin.
export const bankAccounts = [
  {
    bank: 'Banka Adı (örn. Türkiye İş Bankası)',
    accountHolder: 'RotaMarine Denizcilik Elektroniği',
    iban: 'TR00 0000 0000 0000 0000 0000 00',
    currency: 'TRY',
  },
  {
    bank: 'Banka Adı (USD hesap)',
    accountHolder: 'RotaMarine Denizcilik Elektroniği',
    iban: 'TR00 0000 0000 0000 0000 0000 00',
    currency: 'USD',
  },
];
