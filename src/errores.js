class ErrorValidacion extends Error {
  constructor(mensaje, codigo, estado = 400) {
    super(mensaje);
    this.codigo = codigo;
    this.estado = estado;
  }
}

module.exports = { ErrorValidacion };
