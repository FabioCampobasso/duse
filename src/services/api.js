const API_KEY = import.meta.env.VITE_API_KEY;

// Recupera entrambi i valori
const API_URL_DEV = import.meta.env.VITE_API_URL_DEV || "/api";
const API_URL_PROD = import.meta.env.VITE_API_URL_PROD;

// Gestione manuale: cambia questa riga per scegliere quale URL usare
const API_URL = API_URL_PROD; // Cambia in API_URL_PROD per usare produzione

// Funzione helper per costruire URL API
const buildApiUrl = (endpoint) => `${API_URL}${endpoint}`;

// API per verificare la visibilità degli showtimes
export const getShowtimesVisibility = async (filmIdentifier) => {
  try {
    const response = await fetch(
      buildApiUrl(
        `/films/e0965604-1307-4cd6-a300-0ec403f80376/showtimes-visibility`
      )
    );
    const data = await response.json();

    if (response.ok) {
      return { success: true, showShowtimes: data.show_showtimes };
    } else {
      console.error("Errore API:", data.error);
      return { success: false, showShowtimes: false, error: data.error };
    }
  } catch (error) {
    console.error("Errore di rete:", error);
    return { success: false, showShowtimes: false, error: error.message };
  }
};

// API per aggiornare la visibilità degli showtimes (se necessario in futuro)
export const updateShowtimesVisibility = async (
  filmIdentifier,
  showShowtimes
) => {
  try {
    const response = await fetch(
      buildApiUrl(
        `/films/e0965604-1307-4cd6-a300-0ec403f80376/showtimes-visibility`
      ),
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ show_showtimes: showShowtimes }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, showShowtimes: data.show_showtimes };
    } else {
      console.error("Errore API:", data.error);
      return { success: false, error: data.error };
    }
  } catch (error) {
    console.error("Errore di rete:", error);
    return { success: false, error: error.message };
  }
};

// API per cercare i cinema più vicini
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
