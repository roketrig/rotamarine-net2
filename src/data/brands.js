// Birlikte çalışılan markalar. `logo` varsa public/brands altındaki dosya gösterilir,
// yoksa marka adı yazı rozeti olarak çıkar. Yeni logo eklemek için dosyayı
// public/brands klasörüne koyup ilgili satıra `logo: '/brands/dosya.png'` ekleyin.
// `tagline` marka kartlarında görünür, `cover` kartın arka plan görselidir.
export const brands = [
  { name: 'Raymarine', logo: '/brands/raymarine.png', tagline: 'Navigasyon, Radar, MFD, Otopilot' },
  { name: 'Furuno', tagline: 'Balık Bulucu, Radar, Chartplotter' },
  { name: 'Garmin', tagline: 'GPS, Chartplotter, Balık Bulucu' },
  { name: 'Simrad', tagline: 'Multifonksiyon Ekran, Otopilot' },
  { name: 'Lowrance', tagline: 'Sonar ve Balık Bulucu Sistemleri' },
  { name: 'Humminbird', tagline: 'Sonar ve Balık Bulucu Sistemleri' },
  { name: 'Airmar', tagline: 'Transducer ve Sensörler' },
  { name: 'Victron', tagline: 'Enerji ve Şarj Sistemleri' },
  { name: 'FLIR', logo: '/brands/flir.jpg', tagline: 'Termal Görüntüleme Sistemleri' },
  { name: 'Maretron', logo: '/brands/maretron.png', tagline: 'Tekne İzleme ve NMEA 2000' },
  { name: 'Sena', logo: '/brands/sena.png', tagline: 'Marine ve Mürettebat İletişimi' },
  { name: 'Lars Thrane', logo: '/brands/lars-thrane.webp', tagline: 'Uydu Haberleşme ve GMDSS' },
  { name: 'Transpondertech', logo: '/brands/transpondertech.png', tagline: 'AIS Transponder Sistemleri' },
  { name: 'Minn Kota', tagline: 'Elektrikli Deniz Motorları' },
];
