import { createContext } from 'react';

export const CityContext = createContext({ city: null, setCity: () => {} });

export const CoordsContext = createContext({
  coords: { lat: null, lon: null },
  setCoords: () => {},
});

export const UnitsContext = createContext({ units: '', setUnits: () => {} });
