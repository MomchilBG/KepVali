import { useContext } from 'react';
import { UnitsContext } from '../../context/context';
import { unitsValues } from '../../constants';
import './Units.css';

const Units = () => {
  const { units, setUnits } = useContext(UnitsContext);

  const changeUnits = (unitsInput) => {
    if (
      units !== unitsInput &&
      (unitsInput === unitsValues.METRIC || unitsInput === unitsValues.IMPERIAL)
    ) {
      setUnits(unitsInput);
    }
  };

  return (
    <div id="switch-container">
      <div id="switch">
        <button
          className="units-button"
          onClick={() => changeUnits(unitsValues.METRIC)}
        >
          {unitsValues.METRICSYMBOL}
        </button>
        <button
          className="units-button"
          onClick={() => changeUnits(unitsValues.IMPERIAL)}
        >
          {unitsValues.IMPERIALSYMBOL}
        </button>
      </div>
    </div>
  );
};

export default Units;
