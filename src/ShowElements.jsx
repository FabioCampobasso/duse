import React, { useState, useEffect } from "react";
import ShowFilter from "./ShowFilter.jsx";
import ShowCard from "./ShowCard.jsx";
import useData from "./ReadData.jsx";
import useUserLocation from "./UserLocation.jsx";
import citiesData from "../cities_coord.json";
import { format } from "date-fns";
import ResponsiveFooter from "./ResponsiveFooter.jsx";
import {
  movieTitle,
  descriptionTextDate,
  locandinaOrizzontale,
} from "../movie_details.js";
import Sinossi from "./Sinossi";
import { useDateContext } from "./contexts/DateContext";
import { Play } from "lucide-react";

const locandina_vert = new URL(
  `./img/${import.meta.env.VITE_BASE_PATH}-vert.jpg`,
  import.meta.url
).href;
const locandina_orizz = new URL(
  `./img/${locandinaOrizzontale}`,
  import.meta.url
).href;

const ShowElements = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);
  const { positionDate } = useDateContext();
  const CurrentFormattedDate = format(positionDate, "yyyy-MM-dd");
  const { location, requestLocation } = useUserLocation();

  // Stati per la ricerca e i filtri
  const [searchCity, setSearchCity] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);
  const [selectedDate, setSelectedDate] = useState(CurrentFormattedDate);
  const [selectedDistance, setSelectedDistance] = useState(100);
  const [searchParams, setSearchParams] = useState(null);

  // Update selectedDate when positionDate changes
  useEffect(() => {
    setSelectedDate(format(positionDate, "yyyy-MM-dd"));
  }, [positionDate]);

  // Hook per i dati con i parametri di ricerca
  const { data, loading, error } = useData(searchParams);

  // Gestione della ricerca API
  const handleSearch = (params) => {
    setSearchParams(params);
  };

  // Gestione del cambio città
  const handleCityChange = (event) => {
    let cityName = event.target.value;
    setSearchCity(cityName);

    cityName = cityName.trimEnd();
    const city = citiesData.cities.find(
      (c) => c.name.toLowerCase() === cityName.toLowerCase()
    );

    if (city) {
      setSelectedCity(city);
    } else {
      setSelectedCity(null);
    }
  };

  // Gestione del cambio data
  const handleDateChange = (date) => {
    setSelectedDate(date);
  };

  // Gestione del cambio distanza
  const handleDistanceChange = (e) => {
    setSelectedDistance(parseFloat(e.target.value));
  };

  return (
    <main className="d-flex flex-column">
      <div className="flex flex-col lg:flex-row">
        <header className="w-full bg-zinc-900 flex lg:pb-24 justify-center items-center lg:items-start lg:p-8 lg:px-12 h-full lg:h-screen lg:fixed lg:w-1/3 lg:overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none']">
          <div className="w-full">
            {/* Mobile Video/Cover */}
            <div className="relative w-full aspect-video lg:hidden shadow-lg">
              {!showTrailer ? (
                <div
                  className="relative cursor-pointer"
                  onClick={() => setShowTrailer(true)}
                >
                  <img
                    src={locandina_orizz}
                    alt={movieTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black bg-opacity-50 rounded-full p-4 play-pulse">
                      <Play size={40} fill="white" className="text-white" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full" style={{ backgroundImage: `url(${locandina_orizz})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/atWVdDj5DLc"
                    title="Tutta Colpa del Rock - Trailer"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
            {/* Desktop Video/Cover */}
            <div className="hidden lg:block relative w-full aspect-video shadow-lg rounded-lg overflow-hidden">
              {!showTrailer ? (
                <div
                  className="relative cursor-pointer"
                  onClick={() => setShowTrailer(true)}
                >
                  <img
                    src={locandina_orizz}
                    alt={movieTitle}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black bg-opacity-50 rounded-full p-6 play-pulse">
                      <Play size={60} fill="white" className="text-white" />
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative w-full h-full" style={{ backgroundImage: `url(${locandina_orizz})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                  <iframe
                    src="https://www.youtube-nocookie.com/embed/atWVdDj5DLc"
                    title="Tutta Colpa del Rock - Trailer"
                    className="w-full h-full"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              )}
            </div>
            <h1 className="text-zinc-100 font-bold px-7 text-center text-3xl mt-3 mb-2 lg:text-4xl lg:text-left lg:mb-5 uppercase leading-none whitespace-pre-line">
              {movieTitle}
            </h1>
            <p className="text-center mb-2 w-full uppercase font-semibold px-4">
              <span className="text-white block">Dal 28 agosto al cinema</span>
              <span className="text-yellow-400 block">
                in anteprima 9 e 10 agosto
              </span>
            </p>
            <div className="mx-4">
              <Sinossi isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
            </div>
          </div>
        </header>

        {/* Contenuto principale con filtri e risultati */}
        <div className="w-full lg:ml-[33.333333%] lg:w-2/3 flex flex-col">
          <div className="sticky top-0 z-50">
            <ShowFilter
              location={location}
              requestLocation={requestLocation}
              searchCity={searchCity}
              handleCityChange={handleCityChange}
              selectedDate={selectedDate}
              handleDateChange={handleDateChange}
              CurrentFormattedDate={CurrentFormattedDate}
              selectedDistance={selectedDistance}
              handleDistanceChange={handleDistanceChange}
              handleSearch={handleSearch}
            />
          </div>
          <ShowCard
            cinemas={data}
            selectedDate={selectedDate}
            loading={loading}
            error={error}
          />

          <ResponsiveFooter />
        </div>
      </div>
    </main>
  );
};

export default ShowElements;
