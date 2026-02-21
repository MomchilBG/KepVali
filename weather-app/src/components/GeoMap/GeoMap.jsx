import './GeoMap.css';
import { useContext } from 'react';
import { CoordsContext } from '../../context/context';

const GeoMap = () => {
  const { coords } = useContext(CoordsContext);

  return (
    <iframe
      id="map"
      src={`https://www.openstreetmap.org/export/embed.html?bbox=${coords.lon - 0.1}%2C${coords.lat - 0.1}%2C${coords.lon + 0.1}%2C${coords.lat + 0.1}&layer=mapnik&marker=${coords.lat}%2C${coords.lon}`}
    ></iframe>
  );
};

export default GeoMap;
