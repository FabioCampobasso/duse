import React, { useState, useEffect, useRef } from 'react';
import citiesData from '../cities_coord.json';


const FILM_TITLE = import.meta.env.VITE_FILM_TITLE;

const PositionFilter = ({ searchCity, onCityChange, location, requestLocation, onSearch }) => {
  const [suggestions, setSuggestions] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const containerRef = useRef(null);

  const handleInputChange = (event) => {
    setIsFocused(true);
    onCityChange(event);
    const userInput = event.target.value.trim();
    if (userInput.length > 1) {
      const filteredSuggestions = citiesData.cities
        .filter(city => city.name.toLowerCase().startsWith(userInput.toLowerCase()))
        .slice(0, 3);
      setSuggestions(filteredSuggestions);
    } else {
      setSuggestions([]);
    }
  };

  const handleCitySelect = (cityName) => {
    onCityChange({ 
      target: { 
        value: cityName
      } 
    });
    setIsFocused(false);
    
    // Invia la richiesta API con il nome della città invece delle coordinate
    onSearch({
      film_title: FILM_TITLE,
      city: cityName
    });
  };

  const handleRequestLocationClick = async () => {
    const position = await requestLocation();
    if (position) {
      onSearch({
        film_title: FILM_TITLE,
        lat: position.coords.latitude,
        lon: position.coords.longitude
      });
    }
    setIsFocused(false);
  };

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [containerRef]);

  return (
    <div ref={containerRef} className="w-full p-4 lg:!p-8  relative bg-zinc-800">
      <div className="col-span-12 relative rounded-xl">
        <input
          type="text"
          value={searchCity}
          onChange={handleInputChange}
          onFocus={() => setIsFocused(true)}
          className="rounded-lg w-full p-2   lg:!pl-5  bg-zinc-700 text-white border-2 border-yellow-400 placeholder-white text-sm lg:text-xl "
          placeholder={location ? "➤ La tua posizione" : "Inserisci città e scopri il cinema più vicino a te"}
        />
        {isFocused && (
          <ul className="list-group absolute w-full top-full bg-white shadow-lg">
            {!location && (
              <li
                className="bg-[#4488a4] list-group-item text-zinc-200 cursor-pointer border-[#4488a4] font-bold py-2 pl-3 lg:pl-5 text-sm lg:text-lg"
                onClick={handleRequestLocationClick}
                onMouseDown={(e) => e.preventDefault()}
              >
                La tua posizione
              </li>
            )}
            {suggestions.map((city, index) => (
              <li
                key={index}
                className="list-group-item text-zinc-600 bg-zinc-200 text-xs lg:text-lg capitalize py-2 px-2 cursor-pointer"
                onClick={() => handleCitySelect(city.name)}
              >
                {city.name}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default PositionFilter;