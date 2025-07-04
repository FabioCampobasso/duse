const API_KEY = import.meta.env.VITE_API_KEY;

// Recupera entrambi i valori
const API_URL_DEV = import.meta.env.VITE_API_URL_DEV || "/api";
const API_URL_PROD = import.meta.env.VITE_API_URL_PROD;

// Gestione manuale: cambia questa riga per scegliere quale URL usare
const API_URL = API_URL_PROD; // Cambia in API_URL_PROD per usare produzione

export const searchNearestCinemas = async (searchParams) => {
  try {
    console.log("Calling endpoint:", `${API_URL}/nearest_cinemas`);

    const response = await fetch(`${API_URL}/nearest_cinemas`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-API-Key": API_KEY,
        Accept: "application/json",
      },
      body: JSON.stringify(searchParams),
    });

    console.log("Stato risposta:", response.status);
    console.log("Headers risposta:", Object.fromEntries(response.headers));

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || "Errore nella ricerca dei cinema");
    }

    const data = await response.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Errore dettagliato:", error);
    throw error;
  }
};
