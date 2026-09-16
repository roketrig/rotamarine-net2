import {
  FaSatelliteDish,
  FaFish,
  FaWaveSquare,
  FaBroadcastTower,
  FaTv,
  FaMapMarkedAlt,
  FaWifi,
  FaShip,
  FaMicrochip,
  FaBolt,
  FaCompass,
  FaLocationArrow,
  FaExchangeAlt,
  FaNetworkWired,
} from 'react-icons/fa';

export const categoryIconMap = {
  FaSatelliteDish,
  FaFish,
  FaWaveSquare,
  FaBroadcastTower,
  FaTv,
  FaMapMarkedAlt,
  FaWifi,
  FaShip,
  FaMicrochip,
  FaBolt,
  FaCompass,
  FaLocationArrow,
  FaExchangeAlt,
  FaNetworkWired,
};

export function CategoryIcon({ name, ...props }) {
  const Icon = categoryIconMap[name] || FaCompass;
  return <Icon {...props} />;
}
