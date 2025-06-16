import React from "react";
import PositionFilter from "./PositionFilter";
import DateFilter from "./DataFilter";

const ShowFilter = ({
  location,
  requestLocation,
  searchCity,
  handleCityChange,
  handleDateChange,
  selectedDate,
  handleSearch, // Nuova prop per gestire la ricerca
}) => {
  // Funzione che gestisce la ricerca
  const onSearch = (searchParams) => {
    if (handleSearch) {
      handleSearch(searchParams);
    }
  };

  return (
    <div>
      <div className="col-span-12">
        <PositionFilter
          searchCity={searchCity}
          onCityChange={handleCityChange}
          requestLocation={requestLocation}
          location={location}
          onSearch={onSearch} // Passiamo la funzione onSearch
        />
      </div>
      {/* <div className="text-regular bg-red text-center text-white bg-rose-600 text-update-cinema notification-animation">
            ELENCO SALE IN COSTANTE AGGIORNAMENTO
          </div>  */}
      <div>
        <DateFilter
          selectedDate={selectedDate}
          handleDateChange={handleDateChange}
        />
      </div>
    </div>
  );
};

export default ShowFilter;
