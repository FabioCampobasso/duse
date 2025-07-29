import React, { useState, useEffect } from "react";
import ResearchState from "./ResearchState";
import ShowMoreButton from "./ShowMoreButton";
import { Share } from "lucide-react";

const ShowCard = ({ cinemas, selectedDate, loading, error }) => {
  const movieTitle = import.meta.env.VITE_FILM_TITLE;
  const [visibleCount, setVisibleCount] = useState(8);
  const MAX_RESULTS = 30;

  useEffect(() => {
    setVisibleCount(8);
  }, [selectedDate]);

  const isEmpty = (arr) => {
    return !arr || arr.length === 0;
  };

  const cinemasArray = Array.isArray(cinemas) ? cinemas : [];

  const cinemasForDate = cinemasArray.filter(
    (cinema) =>
      cinema.showtime && Object.keys(cinema.showtime).includes(selectedDate)
  );

  const visibleCinemas = cinemasForDate.slice(0, visibleCount);

  const handleShowMore = () => {
    setVisibleCount((prevCount) => Math.min(prevCount + 4, MAX_RESULTS));
  };

  const handleShare = async (cinema) => {
    // Aggiungiamo un console.log per debug
    console.log("Cinema object:", cinema);

    const shareParams = new URLSearchParams({
      lat: cinema.coordinates?.lat || cinema.lat, // Accede a coordinates.lat con fallback
      lon: cinema.coordinates?.lng || cinema.long || cinema.lng, // Accede a coordinates.lng con fallback
      date: selectedDate,
      movie: encodeURIComponent(movieTitle),
    });

    const shareUrl = `${window.location.origin}${
      window.location.pathname
    }#/share?${shareParams.toString()}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: `${movieTitle} al ${cinema.name}`,
          text: `Guarda ${movieTitle} al ${cinema.name} il ${selectedDate}`,
          url: shareUrl,
        });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        alert("Link copiato negli appunti!");
      }
    } catch (error) {
      console.error("Errore durante la condivisione:", error);
    }
  };

  return (
    <>
      <main className="bg-zinc-300 min-h-[50vh] lg:min-h-screen">
        <ResearchState
          loading={loading}
          error={error}
          cinemas={cinemas}
          cinemasForDate={cinemasForDate}
          isEmpty={isEmpty}
        />

        {!loading && !error && cinemas && !isEmpty(cinemasForDate) && (
          <>
            {visibleCinemas.map((cinema, index) => (
              <div key={index} className="m-3">
                <div className="flex">
                  <div className="w-full p-3 !pb-2 !pr-2 lg:!p-6 bg-zinc-100 rounded-xl border-radius-card">
                    <h2
                      className="text-xl lg:text-2xl mb-0 lg:mb-1 text-con-bold text-zinc-700"
                      alt={`Cinema: ${cinema.name}`}
                      onClick={() => {
                        if (cinema.link && cinema.link.includes("http")) {
                          window.open(cinema.link, "_blank");
                        }
                      }}
                    >
                      {cinema.name}
                    </h2>
                    <p
                      className="text-zinc-500 text-regular text-sm lg:text-lg"
                      alt={`All'indirizzo: ${
                        cinema.address
                      } - ${cinema.distance.toFixed(1)} km`}
                    >
                      {cinema.address} - {cinema.distance.toFixed(1)} km
                    </p>

                    <div className="flex justify-between items-center">
                      <div className="flex flex-wrap">
                        {cinema.showtime &&
                          cinema.showtime[selectedDate] &&
                          Object.keys(cinema.showtime[selectedDate]).map(
                            (key) => (
                              <button
                                className="bg-zinc-600 text-bold text-zinc-100 p-1 px-2 mt-2 mr-2 text-xs lg:text-sm rounded-pill bg-hover"
                                key={cinema.showtime[selectedDate][key].ora}
                                data-cinema-name={cinema.name}
                                data-showtime={
                                  cinema.showtime[selectedDate][key].ora
                                }
                                data-movie-path={`/${window.location.pathname.substring(
                                  1
                                )}`}
                                data-selected-date={selectedDate}
                                onClick={() => {
                                  // Meta Pixel conversion event
                                  if (typeof fbq !== 'undefined') {
                                    fbq('track', 'InitiateCheckout');
                                  }
                                  
                                  // TikTok conversion event
                                  if (typeof ttq !== 'undefined') {
                                    ttq.track('InitiateCheckout');
                                  }
                                  
                                  // Google Ads conversion event
                                  if (typeof gtag !== 'undefined') {
                                    gtag('event', 'conversion', {
                                      'send_to': 'AW-1064965664/ToFACMuyp_caEKCs6PsD'
                                    });
                                  }
                                  
                                  window.open(
                                    cinema.showtime[selectedDate][key].url,
                                    "_blank"
                                  );
                                }}
                              >
                                {cinema.showtime[selectedDate][key].ora}
                              </button>
                            )
                          )}
                      </div>
                      <button
                        id={`share-button-${index}-${cinema.name
                          .replace(/\s+/g, "-")
                          .toLowerCase()}`}
                        className="background-share-button text-bold text-zinc-800 p-2 lg:!p- mt-2 text-xs lg:text-md rounded-pill hover:bg-[#4488a4] hover:text-zinc-100 transition-colors flex items-center"
                        data-cinema-name={cinema.name}
                        data-selected-date={selectedDate}
                        data-movie-path={`/${window.location.pathname.substring(1)}`}
                        onClick={() => handleShare(cinema)}
                      >
                        <Share className="hidden lg:block click-through" size={20} />
                        <Share className="lg:hidden click-through" size={16} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <ShowMoreButton
              visibleCount={visibleCount}
              visibleCinemas={visibleCinemas}
              cinemasForDate={cinemasForDate}
              MAX_RESULTS={MAX_RESULTS}
              onShowMore={handleShowMore}
            />
          </>
        )}
      </main>
    </>
  );
};

export default ShowCard;
