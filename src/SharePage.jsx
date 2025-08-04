import React, { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { format, addDays } from "date-fns";
import { it } from "date-fns/locale";
import { searchNearestCinemas } from "./services/api";
import { sinossiShort, sinossiRest, locandinaOrizzontale } from "../movie_details.js";
import { Play } from "lucide-react";
import ResponsiveFooter from "./ResponsiveFooter.jsx";
import FooterPreviewDesktop from "./FooterPreviewDesktop.jsx";

const locandina_orizz = new URL(
  `./img/${locandinaOrizzontale}`,
  import.meta.url
).href;

function SharePage() {
  const [searchParams] = useSearchParams();
  const [cinemas, setCinemas] = useState([]);
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showTrailer, setShowTrailer] = useState(false);

  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  const date = searchParams.get("date");
  const movieTitle = import.meta.env.VITE_FILM_TITLE;

  const getDates = (startDate) => {
    return [
      startDate,
      format(addDays(new Date(startDate), 1), "yyyy-MM-dd"),
      format(addDays(new Date(startDate), 2), "yyyy-MM-dd"),
    ];
  };

  const formatDateExtended = (dateString) => {
    return format(new Date(dateString), "EEEE d MMMM", { locale: it });
  };

  const fetchCinemas = async (lat, lon, date) => {
    setLoading(true);
    try {
      const params = {
        film_title: movieTitle,
        lat: parseFloat(lat),
        lon: parseFloat(lon),
        date: date,
        distance: 100,
        city: "",
        city_coords: {
          lat: parseFloat(lat),
          lon: parseFloat(lon),
        },
      };

      const response = await searchNearestCinemas(params);

      if (Array.isArray(response)) {
        // Filtra i cinema per la data selezionata e prendi i primi 3
        const cinemasForDate = response
          .sort((a, b) => a.distance - b.distance)
          .filter(
            (cinema) =>
              cinema.showtime && Object.keys(cinema.showtime).includes(date)
          )
          .slice(0, 3);

        setCinemas(cinemasForDate);
      } else {
        setCinemas([]);
      }
    } catch (error) {
      console.error("Errore nel caricamento dei cinema:", error);
      setCinemas([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Verifica che tutti i parametri siano presenti e validi
    if (!lat || !lon || !date || !movieTitle) {
      console.log("Parametri mancanti:", { lat, lon, date, movieTitle });
      setLoading(false);
      return;
    }

    // Verifica che lat e lon siano numeri validi
    const latNum = parseFloat(lat);
    const lonNum = parseFloat(lon);
    if (isNaN(latNum) || isNaN(lonNum)) {
      console.error("Coordinate non valide:", { lat, lon });
      setLoading(false);
      return;
    }

    setSelectedDate(date);
    fetchCinemas(lat, lon, date);
  }, [lat, lon, date, movieTitle]);

  const handleDateChange = async (newDate) => {
    setSelectedDate(newDate);
    await fetchCinemas(lat, lon, newDate);
  };

  // Mostra errore se mancano i parametri necessari
  if (!lat || !lon || !date) {
    return (
      <div className="min-h-screen bg-zinc-300 p-4">
        <div className="max-w-2xl mx-auto text-center mt-8">
          <div className="bg-zinc-100 rounded-xl p-6">
            <h1 className="text-xl font-bold text-zinc-700 mb-4">
              Link non valido
            </h1>
            <p className="text-zinc-600 mb-4">
              Parametri mancanti per la ricerca dei cinema
            </p>
            <Link
              to="/"
              className="inline-block bg-[#4488a4] text-white px-4 py-2 rounded-lg hover:bg-[#357a8c] transition-colors"
            >
              Torna alla ricerca
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-300">
      <div className="max-w-2xl mx-auto p-4">
        <h1 className="text-xl font-bold text-zinc-700 text-center mb-3 leading-tight">
          Ti andrebbe di vederlo <br />
          {formatDateExtended(date)}?
        </h1>
        <div className="bg-zinc-100 rounded-xl">
          <div className="relative w-full aspect-video overflow-hidden rounded-t-xl">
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
          <div className="p-6 pt-3">
            <h1 className="text-2xl font-bold text-zinc-700 mb-2 uppercase">
              {movieTitle}
            </h1>
            <p className="text-zinc-500 text-justify m-sinossi-share text-regular correct-sillab-justify mb-4">
              <span className="correct-sillab-justify">{sinossiShort}</span>
              <span className="lg:hidden">
                {!isExpanded && (
                  <button
                    onClick={() => setIsExpanded(true)}
                    className="text-zinc-500 ml-1 font-medium inline text-bold"
                  >
                    ...Mostra altro
                  </button>
                )}
              </span>
              {(isExpanded || window.innerWidth >= 1024) && (
                <>
                  <span className="correct-sillab-justify">{sinossiRest}</span>
                  {isExpanded && (
                    <button
                      onClick={() => setIsExpanded(false)}
                      className="text-zinc-500 ml-1 font-medium inline lg:hidden text-bold"
                    >
                      Mostra meno
                    </button>
                  )}
                </>
              )}
            </p>
            <div className="flex gap-2 mb-6">
              {getDates(date).map((dateOption) => (
                <button
                  key={dateOption}
                  onClick={() => handleDateChange(dateOption)}
                  className={`px-4 py-2 rounded-lg transition-colors ${
                    selectedDate === dateOption
                      ? "bg-zinc-600 text-white"
                      : "bg-zinc-200 hover:bg-zinc-300"
                  }`}
                >
                  {format(new Date(dateOption), "dd/MM")}
                </button>
              ))}
            </div>

            {loading ? (
              <div className="text-center py-8">
                <p className="text-zinc-600">Caricamento...</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cinemas.length > 0 ? (
                  cinemas.map((cinema, index) => (
                    <div
                      key={index}
                      className={
                        index === 0 && selectedDate === date
                          ? "rounded-2xl overflow-hidden bg-[#4488a4] p-1"
                          : "p-4 bg-white rounded-lg"
                      }
                    >
                      {index === 0 && selectedDate === date && (
                        <div className="bg-[#4488a4] text-white text-sm text-center text-bold py-1">
                          Cinema suggerito per te
                        </div>
                      )}
                      <div
                        className={
                          index === 0 && selectedDate === date
                            ? "p-3 bg-zinc-100 rounded-xl"
                            : ""
                        }
                      >
                        <h2
                          className="text-md font-bold text-zinc-700 cursor-pointer"
                          onClick={() => {
                            if (cinema.link && cinema.link.includes("http")) {
                              window.open(cinema.link, "_blank");
                            }
                          }}
                        >
                          {cinema.name}
                        </h2>
                        <p className="text-zinc-500 text-xs mt-1">
                          {cinema.address}
                        </p>
                        <div className="mt-2">
                          {cinema.showtime &&
                            cinema.showtime[selectedDate] &&
                            Object.keys(cinema.showtime[selectedDate]).map(
                              (key) => (
                                <button
                                  key={key}
                                  className="bg-zinc-600 text-bold text-zinc-100 p-1 px-2 mt-2 mr-2 text-xs lg:text-xs rounded-pill hover:bg-zinc-700 transition-colors"
                                  onClick={() =>
                                    window.open(
                                      cinema.showtime[selectedDate][key].url,
                                      "_blank"
                                    )
                                  }
                                >
                                  {cinema.showtime[selectedDate][key].ora}
                                </button>
                              )
                            )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-4">
                    <p className="text-zinc-600">
                      Nessun cinema trovato in questa zona per la data
                      selezionata
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
      
      {/* Desktop Footer */}
      <div className="hidden lg:block">
        <FooterPreviewDesktop />
      </div>
      
      {/* Mobile Footer */}
      <div className="lg:hidden">
        <ResponsiveFooter />
      </div>
    </div>
  );
}

export default SharePage;
