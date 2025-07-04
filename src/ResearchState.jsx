import React from 'react';
import search from "./img/cerca.png";
import not_found from "./img/not_found.png";

const ResearchState = ({ loading, error, cinemas, cinemasForDate, isEmpty }) => {
  if (loading) {
    return (
      <div className="min-h-[30vh] lg:min-h-[80vh] mb-4 lg:mb-0 flex items-center justify-center">
        <span className="loader"></span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[30vh] lg:min-h-[80vh] flex items-center justify-center">
        <h2 className="text-con-bold text-rose-600 text-center text-xl lg:text-3xl text-nowrap uppercase">
          SI È VERIFICATO UN ERRORE <br />
          RIPROVA PIÙ TARDI
        </h2>
      </div>
    );
  }

  if (cinemas === null || cinemas === undefined) {
    return (
      <div className="d-flex flex-column align-items-center p-6 m-8 lg:h-screen">
        <h2 className="text-con-bold text-[#4488a4] text-center text-xl lg:text-3xl text-nowrap lg:mt-40">
          CERCA IL CINEMA PIÙ VICINO A TE
        </h2>
        <img
          src={search}
          className="mb-1 lg:scale-110 lg:mt-10"
          alt="Cerca il cinema più vicino a te!"
        />
      </div>
    );
  }

  if (isEmpty(cinemasForDate)) {
    return (
      <div className="d-flex flex-column align-items-center p-6 m-8 lg:h-screen">
        <h2 className="text-con-bold text-[#4488a4] text-center text-xl lg:text-3xl text-nowrap lg:mt-40">
          NON HO TROVATO CINEMA
        </h2>
        <img
          src={not_found}
          className="mb-1 lg:scale-110 lg:mt-10"
          alt="Nessun cinema trovato"
        />
      </div>
    );
  }

  return null;
};

export default ResearchState;