// c:/Users/ale/Desktop/Talento Tech - React/Ejercicios/DragonBane/src/utils/monedas.js

/**
 * Basado en el precepto:
 * 10 piezas de cobre (pc) = 1 pieza de plata (pp)
 * 10 piezas de plata (pp) = 1 pieza de oro (po)
 * 
 * Equivalencias:
 * 1 po = 10 pp = 100 pc
 * 1 pp = 10 pc
 */

/**
 * Convierte un precio dado en una moneda específica a su equivalente en piezas de cobre.
 * @param {number} price - El precio del artículo.
 * @param {string} currency - La moneda del precio ('oro', 'plata', 'cobre').
 * @returns {number} - El valor equivalente en piezas de cobre.
 */
export const aCobre = (price, currency) => {
  switch (currency) {
    case 'oro':
      return price * 100;
    case 'plata':
      return price * 10;
    case 'cobre':
    default:
      return price;
  }
};

/**
 * Convierte un total de piezas de cobre a la representación en oro, plata y cobre.
 * @param {number} totalCobre - El total en piezas de cobre.
 * @returns {{oro: number, plata: number, cobre: number}} - Un objeto con la cantidad de cada moneda.
 */
export const convertirMonedas = (totalCobre) => {
  const oro = Math.floor(totalCobre / 100);
  const restoPlata = totalCobre % 100;
  const plata = Math.floor(restoPlata / 10);
  const cobre = restoPlata % 10;

  return { oro, plata, cobre };
};

/**
 * Formatea las monedas para mostrarlas en una cadena de texto legible.
 * Ej: "1 po, 5 pp, 3 pc"
 * @param {number} oro 
 * @param {number} plata 
 * @param {number} cobre 
 * @returns {string} - El precio formateado.
 */
export const formatearPrecio = (oro, plata, cobre) => {
    const parts = [];
    if (oro > 0) parts.push(`${oro} po`);
    if (plata > 0) parts.push(`${plata} pp`);
    if (cobre > 0) parts.push(`${cobre} pc`);
    
    if (parts.length === 0) return '0 pc';

    return parts.join(', ');
};