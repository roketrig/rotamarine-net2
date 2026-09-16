// Ürün kategorileri. Yeni bir kategori eklemek için buraya bir satır eklemeniz yeterli.
export const categories = [
  { slug: 'su-ustu-radarlari', name: 'Su Üstü Radarları', icon: 'FaSatelliteDish' },
  { slug: 'balik-bulucu', name: 'Balık Bulucular', icon: 'FaFish' },
  { slug: 'sonarlar', name: 'Sonarlar', icon: 'FaWaveSquare' },
  { slug: 'vhf-telsizleri', name: 'VHF Telsizleri', icon: 'FaBroadcastTower' },
  { slug: 'tv-antenleri', name: 'TV Antenleri', icon: 'FaTv' },
  { slug: 'gps-chartplotter', name: 'GPS Chartplotterlar', icon: 'FaMapMarkedAlt' },
  { slug: 'telsiz-antenler', name: 'Telsiz Antenleri', icon: 'FaWifi' },
  { slug: 'ais-klas-a-b', name: 'AIS Klas A / B', icon: 'FaShip' },
  { slug: 'transducer', name: 'Transducerlar', icon: 'FaMicrochip' },
  { slug: 'guc-kaynaklari', name: 'Güç Kaynakları', icon: 'FaBolt' },
  { slug: 'oto-pilotlar', name: 'Oto Pilotlar', icon: 'FaCompass' },
  { slug: 'gps-gyro-compass', name: 'GPS Gyro Compass', icon: 'FaLocationArrow' },
  { slug: 'nmea-bufferlar', name: 'NMEA Bufferlar', icon: 'FaExchangeAlt' },
  { slug: 'multiplexerler', name: 'Multipleksörler', icon: 'FaNetworkWired' },
];

export const categoryBySlug = (slug) => categories.find((c) => c.slug === slug);
