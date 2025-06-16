import { useState, useEffect } from "react";
import { searchNearestCinemas } from "./services/api";

const useData = (searchParams) => {
  const [data, setData] = useState(null);  // Cambiato da [] a null
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    // Se non ci sono parametri di ricerca, mantieni lo stato null iniziale
    if (!searchParams || !searchParams.film_title || (!searchParams.lat && !searchParams.city)) {
      setData(null);  // Imposta null invece di []
      return;
    }

    setLoading(true);
    try {
      const response = await searchNearestCinemas(searchParams);
      setData(response);
      setError(null);
    } catch (err) {
      setError(err.message);
      setData(null);  // Imposta null in caso di errore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [searchParams]);

  return { data, loading, error };
};

export default useData;