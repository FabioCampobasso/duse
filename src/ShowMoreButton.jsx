import React from 'react';

const ShowMoreButton = ({ visibleCount, visibleCinemas, cinemasForDate, MAX_RESULTS, onShowMore }) => {
  const hasMoreCinemas = visibleCinemas.length < cinemasForDate.length;
  const isMaxResultsReached = visibleCount >= MAX_RESULTS;

  // Se non ci sono altri cinema, non mostrare il pulsante
  if (!hasMoreCinemas) {
    return null;
  }

  const getButtonState = () => {
    if (isMaxResultsReached) {
      return {
        text: 'Mostra altri',
        disabled: true,
        className: 'text-zinc-400 bg-zinc-200 cursor-not-allowed'
      };
    }
    return {
      text: 'Mostra altri',
      disabled: false,
      className: 'text-zinc-700 bg-zinc-100 hover:bg-zinc-200'
    };
  };

  const buttonState = getButtonState();

  return (
    <div className="bg-zinc-300 p-3 d-flex justify-content-center lg:mb-20">
      <button
        className={`border-radius-class text-md m-2 p-1 px-3 text-con-regular lg:position-button ${buttonState.className}`}
        onClick={onShowMore}
        disabled={buttonState.disabled}
      >
        {buttonState.text}
      </button>
    </div>
  );
};

export default ShowMoreButton;