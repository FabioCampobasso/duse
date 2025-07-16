import React, { useState, useEffect } from "react";
import ShowElements from "./ShowElements";
import ShowPreview from "./ShowPreview";
import { getShowtimesVisibility } from "./services/api";

function FirstPage() {
  const [showShowtimes, setShowShowtimes] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let timeoutId;

    const fetchShowtimesVisibility = async () => {
      try {
        // Timeout di 5 secondi - se non risponde entro questo tempo, mostra ShowPreview
        timeoutId = setTimeout(() => {
          setShowShowtimes(false);
          setLoading(false);
        }, 5000);

        // Ottieni il film identifier dal pathname (es: /dune-2 -> dune-2, /elio/ -> elio)
        const pathname = window.location.pathname;
        // Rimuovi slash iniziali e finali
        const filmIdentifier = pathname.replace(/^\/+|\/+$/g, '');
        
        if (!filmIdentifier || filmIdentifier === '') {
          clearTimeout(timeoutId);
          setShowShowtimes(false);
          setLoading(false);
          return;
        }

        const result = await getShowtimesVisibility(filmIdentifier);
        
        // Cancella il timeout se la risposta arriva prima
        clearTimeout(timeoutId);
        
        // Mostra ShowElements SOLO se success è true E showShowtimes è true
        if (result.success === true && result.showShowtimes === true) {
          setShowShowtimes(true);
        } else {
          setShowShowtimes(false);
        }
      } catch (error) {
        // Qualsiasi eccezione -> ShowPreview
        clearTimeout(timeoutId);
        console.error('Errore nel caricamento:', error);
        setShowShowtimes(false);
      } finally {
        setLoading(false);
      }
    };

    fetchShowtimesVisibility();

    // Cleanup del timeout se il componente viene smontato
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-screen">Caricamento...</div>;
  }

  return <div>{showShowtimes ? <ShowElements /> : <ShowPreview />}</div>;
}

export default FirstPage;
