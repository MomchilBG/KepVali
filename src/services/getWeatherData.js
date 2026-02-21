import { openWeatherApiKey } from '../constants';
const apiKey = openWeatherApiKey.APIKEY;

export const getReadingFor = (city, units) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${units}&appid=${apiKey}`,
  );
};

export const getForecastFor = (lat, lon, units) => {
  return fetch(
    `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${apiKey}`,
  );
};
