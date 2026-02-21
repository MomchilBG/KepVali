export const weatherConditions = Object.freeze({
  CLEAR: 'clear',
  CLOUDS: 'clouds',
  FOG: 'fog',
  RAIN: 'rain',
  SNOW: 'snow',
  THUNDERSTORM: 'thunderstorm',
});

export const priorityConditons = Object.freeze({
  THUNDERSTORM: 7,
  SNOW: 6,
  RAIN: 5,
  DRIZZLE: 4,
  FOG: 3,
  CLOUDS: 2,
  CLEAR: 1,
});

export const symbols = Object.freeze({
  ARROWUP: 'ᐃ',
  ARROWDOWN: 'ᐁ',
});

export const openWeatherApiKey = Object.freeze({
  APIKEY: import.meta.env.VITE_API_KEY,
});

export const defaultValues = Object.freeze({
  DEFCITY: 'Sofia',
  DEFLAT: 42.6975,
  DEFLON: 23.3242,
  DEFUNITS: 'metric',
});

export const placeholders = Object.freeze([
  'Rome, IT',
  'Dublin, IE',
  'Athens',
  'Moscow',
  'Tokyo',
  'Veliko Tarnovo',
  'Johannesburg',
  'Beijing',
  'Luebeck, DE',
  'Jersey',
  'York, GB',
  'Lincoln, GB',
  'Lincoln, US',
  'Sofia',
]);

export const unitsValues = Object.freeze({
  METRIC: 'metric',
  METRICSYMBOL: '°C',
  IMPERIAL: 'imperial',
  IMPERIALSYMBOL: '°F',
});
