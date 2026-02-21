import { useContext, useState } from 'react';
import { CityContext } from '../../context/context.js';
import { placeholders } from '../../constants.js';
import './Header.css';

const selectRandomPlaceholder = () => {
  const randomIndex = Math.floor(Math.random() * placeholders.length);
  const randomPlaceholder = placeholders[randomIndex];
  return randomPlaceholder;
};

const Header = () => {
  const { city, setCity } = useContext(CityContext);
  const [search, setSearch] = useState('');

  const changeSearch = (value) => {
    setSearch(value.trim());
  };

  const changeCity = () => {
    if (search && search !== city) {
      setCity(search);
    }
  };

  return (
    <div key="search-bar" id="search-bar">
      <input
        type="text"
        id="search"
        placeholder={`${selectRandomPlaceholder()}...`}
        onChange={(e) => changeSearch(e.target.value)}
      />
      <button id="search-button" onClick={() => changeCity()}>
        🔍︎
      </button>
    </div>
  );
};

export default Header;
