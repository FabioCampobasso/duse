// -------------------- CONTENT TO MODIFY BELOW THIS LINE --------------------

export const movieTitle = `Duse`;
export const releaseDate = `18.09.2025`;
export const releasePreviewDate = `18.09.2025`;
export const descriptionTextDate = `Dal 18 settembre al cinema`;

export const fullSinossi = `Eleonora Duse ha una leggendaria carriera alle spalle che sembra ormai conclusa, ma nei tempi feroci tra la Grande Guerra e l’ascesa del fascismo, la Divina sente un richiamo più forte di ogni rassegnazione e torna lì dove la sua vita è iniziata: sul palcoscenico. Non è solo il desiderio di recitare a muoverla, ma un’urgenza profonda: la necessità di riaffermare sé stessa in un mondo che cambia inesorabilmente e che minaccia di toglierle tutto, persino l’indipendenza che ha conquistato con il lavoro di tutta una vita. Inaspettati rovesci finanziari la mettono di fronte a una scelta, e così, ancora una volta, Eleonora sceglie il teatro come unico spazio di verità e di resistenza. Con la sua arte come unica arma, sfida il tempo e il disincanto, trasformando ogni parola e ogni gesto in un atto rivoluzionario. Ma il prezzo della bellezza contro la brutalità del potere e della Storia è alto, gli affetti sembrano dissolversi e la sua salute si aggrava. Eppure, Eleonora affronterà l’ultimo viaggio dimostrando che si può rinunciare alla vita stessa, ma mai alla propria natura.`;

export const detailsCast = `Valeria Bruni Tedeschi, Fanni Wrochna, Noémie Merlant, Fausto Russo Alesi, Edoardo Sorgente, Vincenzo Nemolato, Gaja Masciale, Vincenza Modica, Mimmo Borrelli, Savino Paparella, Vincenzo Pirrotta, Federico Pacifici, Marcello Mazzarella`; //cast

export const locandinaOrizzontale = `duse-orizz.jpg`;

// -------------------- DO NOT MODIFY BELOW THIS LINE --------------------

const splitSinossi = (fullSinossi, maxLength = 110) => {
  const lastSpace = fullSinossi.substring(0, maxLength + 1).lastIndexOf(" ");
  const splitPoint = lastSpace > 0 ? lastSpace : maxLength;

  return {
    short: fullSinossi.substring(0, splitPoint),
    rest: fullSinossi.substring(splitPoint),
  };
};

const { short, rest } = splitSinossi(fullSinossi);
export const sinossiShort = short;
export const sinossiRest = rest;
