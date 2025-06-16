
// -------------------- CONTENT TO MODIFY BELOW THIS LINE --------------------

export const movieTitle = `ballerina`; //nome film

export const releaseDate = `12.06.2025`; //  data di uscita

const fullSinossi = `Eve Macarro è una ragazzina che sogna di diventare una ballerina, che vive con il padre in un luogo isolato, cercando di continuare una vita normale dopo la morte della madre e la presunta scomparsa della sorella. Una notte, un gruppo di uomini fa irruzione nella loro casa con l'obbiettivo di rapire la ragazzina. Il padre reagisce eliminando tutti i nemici, appartenenti a una setta, il cui capo, il Cancelliere, minaccia di uccidere lui e la bambina se non si arrende. I due riescono a fuggire all'assalto, ma il padre, ferito, non sopravvive.`;

export const detailsCast = `Elena Kampouris, Saul Nanni, Lorenzo Richelmy, Enrico Inserra, Francesco Garilli`; //cast



// -------------------- DO NOT MODIFY BELOW THIS LINE --------------------





const splitSinossi = (fullSinossi, maxLength = 110) => {
  const lastSpace = fullSinossi.substring(0, maxLength + 1).lastIndexOf(' ');
  const splitPoint = lastSpace > 0 ? lastSpace : maxLength;
  
  return {
    short: fullSinossi.substring(0, splitPoint),
    rest: fullSinossi.substring(splitPoint)
  };
};

const { short, rest } = splitSinossi(fullSinossi);
export const sinossiShort = short;
export const sinossiRest = rest;