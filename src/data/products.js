import { categories } from './categories';
import { categoryPlaceholder } from '../utils/placeholder';

// ============================================================================
// ÖRNEK / DEMO ÜRÜN VERİSİ
// Gerçek ürünleriniz ve fotoğrafları elinize geçtiğinde bu dosyadaki listeyi
// güncelleyin (veya bu diziyi tamamen kendi ürünlerinizle değiştirin).
// Görseller şu an gerçek fotoğraf değil, kategoriye göre üretilen yer tutucudur.
// ============================================================================

const raw = [
  // Su Üstü Radarları
  { name: 'Açık Deniz Radar Sistemi 4kW', brand: 'Furuno', category: 'su-ustu-radarlari' },
  { name: 'Broadband Radar Ünitesi', brand: 'Simrad', category: 'su-ustu-radarlari' },
  // Balık Bulucular
  { name: 'CHIRP Balık Bulucu 9"', brand: 'Garmin', category: 'balik-bulucu' },
  { name: 'SplitShot Balık Bulucu', brand: 'Lowrance', category: 'balik-bulucu' },
  { name: 'Helix 12 Balık Bulucu', brand: 'Humminbird', category: 'balik-bulucu' },
  // Sonarlar
  { name: 'Multi Beam Sonar Modülü', brand: 'Furuno', category: 'sonarlar' },
  { name: 'StructureScan Yan Taramalı Sonar', brand: 'Lowrance', category: 'sonarlar' },
  // VHF Telsizleri
  { name: 'DSC VHF El Telsizi', brand: 'Standard Horizon', category: 'vhf-telsizleri' },
  { name: 'Sabit Montaj VHF Telsiz', brand: 'Icom', category: 'vhf-telsizleri' },
  // TV Antenleri
  { name: 'Uydu TV Anteni 37cm', brand: 'KVH', category: 'tv-antenleri' },
  { name: 'Omni Yönlü Tekne TV Anteni', brand: 'Glomex', category: 'tv-antenleri' },
  // GPS Chartplotterlar
  { name: 'GPSMAP Chartplotter 12"', brand: 'Garmin', category: 'gps-chartplotter' },
  { name: 'NSS Evo3 Multifonksiyon Ekran', brand: 'Simrad', category: 'gps-chartplotter' },
  { name: 'Axiom Chartplotter 9"', brand: 'Raymarine', category: 'gps-chartplotter' },
  // Telsiz Antenler
  { name: 'VHF Fiberglas Anten 1.2m', brand: 'Glomex', category: 'telsiz-antenler' },
  { name: 'AIS/VHF Kombi Anten', brand: 'Shakespeare', category: 'telsiz-antenler' },
  // AIS Klas A/B
  { name: 'AIS Klas B Transponder', brand: 'Icom', category: 'ais-klas-a-b' },
  { name: 'AIS Klas A Transponder', brand: 'JRC', category: 'ais-klas-a-b' },
  // Transducerlar
  { name: 'CHIRP Transducer Ayna Montaj', brand: 'Airmar', category: 'transducer' },
  { name: 'Gövde İçi Transducer', brand: 'Airmar', category: 'transducer' },
  // Güç Kaynakları
  { name: 'Deniz Tipi Akü Şarj Cihazı', brand: 'Victron Energy', category: 'guc-kaynaklari' },
  { name: 'Marine İnverter 2000W', brand: 'Victron Energy', category: 'guc-kaynaklari' },
  // Oto Pilotlar
  { name: 'Otopilot Kontrol Ünitesi', brand: 'Raymarine', category: 'oto-pilotlar' },
  { name: 'NAC-3 Otopilot Bilgisayarı', brand: 'Simrad', category: 'oto-pilotlar' },
  // GPS Gyro Compass
  { name: 'Satellite Compass GPS', brand: 'Furuno', category: 'gps-gyro-compass' },
  { name: 'Gyro Pusula Sistemi', brand: 'JRC', category: 'gps-gyro-compass' },
  // NMEA Bufferlar
  { name: 'NMEA 0183 Buffer / Repeater', brand: 'Actisense', category: 'nmea-bufferlar' },
  // Multipleksörler
  { name: 'NMEA Multiplexer Cihazı', brand: 'Actisense', category: 'multiplexerler' },
];

const categoryCounters = {};

export const products = raw.map((p, i) => {
  categoryCounters[p.category] = (categoryCounters[p.category] || 0) + 1;
  const id = `${p.category}-${categoryCounters[p.category]}`;
  const cat = categories.find((c) => c.slug === p.category);
  return {
    id,
    name: p.name,
    brand: p.brand,
    category: p.category,
    categoryName: cat ? cat.name : p.category,
    images: [categoryPlaceholder(p.category, p.name)],
    description:
      p.description ||
      `${p.brand} ${p.name}. Detaylı teknik bilgi, stok durumu ve fiyat için WhatsApp üzerinden bize ulaşabilirsiniz.`,
    featured: i % 3 === 0,
  };
});

export function getProductsByCategory(slug) {
  return products.filter((p) => p.category === slug);
}

export function getProductById(id) {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}
