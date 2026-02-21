import { useState } from 'react';
import {
  CityContext,
  CoordsContext,
  UnitsContext,
} from '../../context/context.js';
import Header from '../Header/Header.jsx';
import WeatherCard from '../WeatherCard/WeatherCard.jsx';
import GeoMap from '../GeoMap/GeoMap.jsx';
import ForecastList from '../ForecastList/ForecastList.jsx';
import Units from '../Units/Units.jsx';
import { defaultValues } from '../../constants.js';
import './App.css';

const { DEFCITY, DEFLAT, DEFLON, DEFUNITS } = defaultValues;

function App() {
  const [city, setCity] = useState(DEFCITY);
  const [coords, setCoords] = useState({ lat: DEFLAT, lon: DEFLON });
  const [units, setUnits] = useState(DEFUNITS);

  return (
    <>
      <CityContext.Provider value={{ city, setCity }}>
        <CoordsContext.Provider value={{ coords, setCoords }}>
          <UnitsContext.Provider value={{ units, setUnits }}>
            <GeoMap />
            <div className="content">
              <div id="data">
                <Header />
                <WeatherCard />
                <ForecastList />
              </div>
              <Units />
            </div>
          </UnitsContext.Provider>
        </CoordsContext.Provider>
      </CityContext.Provider>
    </>
  );
}

export default App;
