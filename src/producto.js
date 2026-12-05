const { ErrorValidacion } = require('./errores');

const MAX_ENTERO = 2147483647;

function validarNombre(nombre) {
  if (typeof nombre !== 'string') {
    throw new ErrorValidacion('El nombre debe ser texto.', 'NOMBRE_INVALIDO');
  }
  const limpio = nombre.trim();
  const len = Array.from(limpio).length;
  if (len < 1 || len > 100) {
    throw new ErrorValidacion('El nombre debe tener entre 1 y 100 caracteres.', 'NOMBRE_INVALIDO');
  }
  return limpio;
}

function validarStock(stock) {
  if (!Number.isInteger(stock) || stock < 0 || stock > MAX_ENTERO) {
    throw new ErrorValidacion('El stock debe ser entero entre 0 y 2147483647.', 'STOCK_INVALIDO');
  }
  return stock;
}

function validarUmbral(umbral) {
  if (umbral === undefined) return 5;
  if (typeof umbral !== 'string' || !/^(0|[1-9][0-9]*)$/.test(umbral)) {
    throw new ErrorValidacion('El umbral debe ser un entero decimal válido.', 'UMBRAL_INVALIDO');
  }
  const n = Number(umbral);
  if (!Number.isSafeInteger(n) || n > MAX_ENTERO) {
    throw new ErrorValidacion('El umbral excede el máximo permitido.', 'UMBRAL_INVALIDO');
  }
  return n;
}

module.exports = { validarNombre, validarStock, validarUmbral };
