import { Helmet } from 'react-helmet-async';
import HeroSlider from '../components/HeroSlider';
import CategoryGrid from '../components/CategoryGrid';
import ProductSlider from '../components/ProductSlider';
import BrandShowcase from '../components/BrandShowcase';
import ValueStrip from '../components/ValueStrip';
import BrandsSlider from '../components/BrandsSlider';

function HomePage() {
  return (
    <>
      <Helmet>
        <title>RotaMarine | Deniz Elektroniği ve Navigasyon Ekipmanları</title>
        <meta
          name="description"
          content="Radar, balık bulucu, sonar, VHF telsiz, GPS chartplotter, AIS, oto pilot ve daha fazlası. Profesyonel deniz elektroniği ürünleri, fiyat ve stok için WhatsApp'tan yazın."
        />
        <meta
          name="keywords"
          content="deniz elektroniği, radar, balık bulucu, sonar, vhf telsiz, gps chartplotter, ais transponder, oto pilot, nmea multiplexer"
        />
        <meta property="og:title" content="RotaMarine | Deniz Elektroniği ve Navigasyon Ekipmanları" />
        <meta property="og:description" content="Profesyonel deniz elektroniği ve navigasyon ekipmanları." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://rotamarine.net" />
        <link rel="canonical" href="https://rotamarine.net" />
      </Helmet>

      <HeroSlider />
      <CategoryGrid />
      <ProductSlider />
      <BrandShowcase limit={6} />
      <ValueStrip />
      <BrandsSlider />
    </>
  );
}

export default HomePage;
