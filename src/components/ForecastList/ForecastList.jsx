import { useContext, useEffect, useState, useRef } from 'react';
import { CoordsContext, UnitsContext } from '../../context/context.js';
import { getForecastFor } from '../../services/getWeatherData.js';
import { priorityConditons, symbols, unitsValues } from '../../constants.js';
import moment from 'moment-timezone';
import './ForecastList.css';

const { THUNDERSTORM, SNOW, RAIN, DRIZZLE, FOG, CLOUDS, CLEAR } =
  priorityConditons;

const setIcon = (el, icon) => {
  const weatherId = el.weather[0].id;

  if (weatherId >= 200 && weatherId <= 232) {
    icon.priority = THUNDERSTORM;
    icon.icon = '11d';
  } else if (weatherId >= 600 && weatherId <= 622) {
    if (SNOW > icon.priority) {
      icon.priority = SNOW;
      icon.icon = '13d';
    }
  } else if (weatherId >= 500 && weatherId <= 531) {
    if (RAIN > icon.priority) {
      icon.priority = RAIN;
      icon.icon = el.weather[0].icon.slice(0, -1) + 'd';
    }
  } else if (weatherId >= 300 && weatherId <= 321) {
    if (DRIZZLE > icon.priority) {
      icon.priority = DRIZZLE;
      icon.icon = '09d';
    }
  } else if (weatherId >= 701 && weatherId <= 781) {
    if (FOG > icon.priority) {
      icon.priority = FOG;
      icon.icon = '50d';
    }
  } else if (weatherId >= 801 && weatherId <= 804) {
    if (CLOUDS > icon.priority) {
      icon.priority = CLOUDS;
      icon.icon = el.weather[0].icon.slice(0, -1) + 'd';
    }
  } else if (weatherId === 800) {
    if (CLEAR > icon.priority) {
      icon.priority = CLEAR;
      icon.icon = el.weather[0].icon.slice(0, -1) + 'd';
    }
  }
};

const setTemps = (el, temps) => {
  const tempMin = el.main.temp_min;
  const tempMax = el.main.temp_max;

  if (+temps.low > tempMin) {
    temps.low = tempMin.toFixed(1);
  }

  if (+temps.high < tempMax) {
    temps.high = tempMax.toFixed(1);
  }
};

const getFiveDaysSummarized = (forecastData) => {
  let date = forecastData.list[0].dt_txt.split(' ')[0];
  let temps = { low: Infinity, high: -Infinity };
  const icon = { priority: 0, icon: '' };
  let forecastParams = { day: '', icon: '', temps: '' };
  const forecast = [];

  forecastData.list.map((el) => {
    if (date !== el.dt_txt.split(' ')[0]) {
      forecastParams.temps = { ...temps };
      forecastParams.day = moment(date).format('ddd');
      forecastParams.icon = icon.icon;

      forecast.push({ ...forecastParams });

      date = el.dt_txt.split(' ')[0];
      temps = { low: Infinity, high: -Infinity };
      icon.priority = 0;
    }

    setIcon(el, icon);
    setTemps(el, temps);
  });

  return forecast;
};

const ForecastList = () => {
  const { coords } = useContext(CoordsContext);
  const { units } = useContext(UnitsContext);
  const [forecast, setForecast] = useState(null);
  const ref = useRef(coords);

  useEffect(() => {
    if (ref.current !== coords) {
      ref.current = coords;
      getForecastFor(coords.lat, coords.lon, units)
        .then((response) => {
          return response.json();
        })
        .then((forecastData) => {
          setForecast(getFiveDaysSummarized(forecastData));
        })
        .catch((error) => console.log(error));
    }
  }, [coords, units]);

  return (
    forecast && (
      <div id="forecast">
        <p id="forecast-title">5 days forecast:</p>
        <div id="days">
          {forecast.map((day, index) => {
            return (
              <div className="forecast-day" key={index}>
                <p>{day.day}</p>
                <img
                  src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
                  alt="icon"
                />
                <div id="temps">
                  <div>
                    <p>{symbols.ARROWUP}</p>
                    <p>
                      {day.temps.high}
                      {units === unitsValues.METRIC
                        ? unitsValues.METRICSYMBOL
                        : unitsValues.IMPERIALSYMBOL}
                    </p>
                  </div>
                  <div>
                    <p>{symbols.ARROWDOWN}</p>
                    <p>
                      {day.temps.low}
                      {units === unitsValues.METRIC
                        ? unitsValues.METRICSYMBOL
                        : unitsValues.IMPERIALSYMBOL}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    )
  );
};

export default ForecastList;
