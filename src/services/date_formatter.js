import { format } from 'date-fns';
import { it } from 'date-fns/locale';

export const formatAllDate = (releaseDate) => {
  const [day, month, year] = releaseDate.split('.');
  const date = new Date(year, month - 1, day);

  if (isNaN(date.getTime())) {
    throw new Error(`Data non valida: ${releaseDate}`);
  }

  return {
    info: `Dal ${format(date, 'd MMMM', { locale: it })} al cinema`,
    reminder: format(date, 'dd/MM/yyyy'),
    share: format(date, 'EEEE d MMMM', { locale: it }),
  };
};
