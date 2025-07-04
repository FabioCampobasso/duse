// -------------------- CONTENT TO MODIFY BELOW THIS LINE --------------------

export const movieTitle = `Tutta Colpa\ndel Rock`;
export const releaseDate = `28.08.2025`;
export const releasePreviewDate = `09.08.2025`;
export const descriptionTextDate = `Dal 28 agosto al cinema\nin anteprima 9 e 10 agosto`;

export const fullSinossi = `Bruno è un ex chitarrista rock caduto in disgrazia, bugiardo patologico, egoista, vanesio e padre assente. Dopo una sequenza di errori tragicomici finisce in carcere. Sembra che abbia toccato il fondo e, invece, proprio nel luogo più costrittivo che esista, nasce per lui un’occasione imprevista: fondare una band con altri detenuti per partecipare al Roma Rock Contest e vincere i soldi necessari a mantenere una promessa fatta alla figlia Tina: portarla negli USA per un leggendario "Rock Tour". Intorno a lui si raccoglie un gruppo di improbabili musicisti reclusi: Roberto, il suo compagno di cella e padre affettuoso; Osso, un gigante minaccioso eppure fragile; il Professore, un intellettuale schivo e silenzioso; Eva, una batterista sui generis e K Bone, un ex-trapper che si trasforma in penna e vero spirito trainante della band. Tra momenti comici, scontri e legami inaspettati, la musica diventa un’occasione di rinascita, amicizia e riscatto.`;

export const detailsCast = `Lillo Petrolo, Maurizio Lastrico, Elio, Naska, Valerio Aprea, Massimo De Lorenzo, Agnese Claisse, Massimo Cagnina con Carolina Crescentini`; //cast

export const locandinaOrizzontale = `tuttacolpadelrock-orizz.jpg`;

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
