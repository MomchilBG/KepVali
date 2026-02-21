import {
  CityContext,
  CoordsContext,
  UnitsContext,
} from '../../context/context.js';
import { useContext, useEffect, useState } from 'react';
import { getReadingFor } from '../../services/getWeatherData.js';
import { getImage } from '../../services/getImage.js';
import { weatherConditions, unitsValues } from '../../constants.js';
import moment from 'moment-timezone';
import './WeatherCard.css';

const imgContainer = document.getElementById('imageContainer');

const changeImage = (weather) => {
  return getImage(weather).then((url) => {
    const newImg = document.createElement('img');
    newImg.src = url;
    newImg.className = 'bg-image';

    newImg.onload = () => {
      imgContainer.appendChild(newImg);
      newImg.offsetHeight;

      const oldImg = imgContainer.querySelector('.visible');
      newImg.classList.add('visible');
      if (oldImg) {
        newImg.addEventListener(
          'transitionend',
          () => {
            oldImg.remove();
          },
          { once: true },
        );
      }
    };
  });
};

const getLocalDateAndTime = (timezone) => {
  const localTime = moment().utcOffset(timezone / 60);
  return [localTime.format('h:mm A'), localTime.format('DD.MM.YY')];
};

const WeatherCard = () => {
  const { city } = useContext(CityContext);
  const { units } = useContext(UnitsContext);
  const { setCoords } = useContext(CoordsContext);
  const [[id, temp, desc, timezone, countryCode, icon], setReading] = useState([
    null,
    null,
    null,
    null,
    null,
    null,
  ]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (city) {
      getReadingFor(city, units)
        .then((response) => {
          return response.json();
        })
        .then((reading) => {
          if (reading.cod === '404') {
            throw new Error('City not found');
          }

          setError('');

          setReading([
            reading.weather[0].id,
            reading.main.temp.toFixed(1),
            reading.weather[0].description,
            reading.timezone,
            reading.sys.country,
            reading.weather[0].icon,
          ]);

          setCoords(() => ({ lat: reading.coord.lat, lon: reading.coord.lon }));
        })
        .catch((error) => {
          setError(error.message);
        });
    }
  }, [city, units, setCoords]);

  useEffect(() => {
    if (id) {
      const { CLEAR, CLOUDS, SNOW, THUNDERSTORM, RAIN, FOG } =
        weatherConditions;
      let weather;
      switch (Math.floor(id / 100)) {
        case 2:
          weather = THUNDERSTORM;
          break;
        case 3:
        case 5:
          weather = RAIN;
          break;
        case 6:
          weather = SNOW;
          break;
        case 7:
          weather = FOG;
          break;
        case 8:
          if (id === 800) {
            weather = CLEAR;
          } else {
            weather = CLOUDS;
          }
      }

      changeImage(weather).catch((err) => {
        setError(err);
      });
    }
  }, [id]);

  const localTime = getLocalDateAndTime(timezone);

  return error ? (
    <p>{error}</p>
  ) : (
    <>
      <div key="reading" id="reading">
        <div className="loc-and-desc">
          <div id="location">
            {city.includes(',')
              ? `${city.split(',')[0]}, ${city.split(',')[1].toUpperCase()}`
              : `${city}, ${countryCode}`}
          </div>
          <div className="time">{localTime[0]}</div>
        </div>
        <div className="loc-and-desc">
          <div id="description">{desc}</div>
          <div className="time">{localTime[1]}</div>
        </div>
        <div id="temperature">
          {icon && (
            <img
              src={`https://openweathermap.org/img/wn/${icon}@2x.png`}
              alt="icon"
            />
          )}
          {temp}
          {units === unitsValues.METRIC
            ? unitsValues.METRICSYMBOL
            : unitsValues.IMPERIALSYMBOL}
        </div>
      </div>
    </>
  );
};

export default WeatherCard;
