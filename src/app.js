const path = require('path');
const express = require('express');
const { ErrorValidacion } = require('./errores');
const { validarNombre, validarStock, validarUmbral } = require('./producto');

function createApp() {
  const app = express();
  const productos = [];
  let siguienteId = 1;

  app.use(express.json({ limit: '10kb' }));
  app.use(express.static(path.join(process.cwd(), 'src', 'public')));

  app.get('/health', (req, res) => res.json({
    estado: 'ok', revision: process.env.BUILD_SHA || 'local',
  }));

  app.use('/productos', (req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
  });

  app.post('/productos', (req, res) => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      throw new ErrorValidacion('El cuerpo debe ser un objeto JSON.', 'JSON_INVALIDO');
    }
    const nombre = validarNombre(req.body.nombre);
    const stock = validarStock(req.body.stock);
    const nuevo = { id: siguienteId++, nombre, stock };
    productos.push(nuevo);
    res.status(201).json(nuevo);
  });

  app.get('/productos', (req, res) => res.json(productos));

  app.get('/productos/stock-bajo', (req, res) => {
    const umbral = validarUmbral(req.query.umbral);
    res.json(productos.filter((p) => p.stock <= umbral));
  });

  app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada.', codigo: 'RUTA_NO_ENCONTRADA' });
  });

  app.use((err, req, res, _next) => {
    if (err instanceof ErrorValidacion) {
      return res.status(err.estado).json({ error: err.message, codigo: err.codigo });
    }
    if (err.type === 'entity.too.large') {
      return res.status(413).json({ error: 'Payload excedido.', codigo: 'PAYLOAD_EXCEDIDO' });
    }
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ error: 'JSON malformado.', codigo: 'JSON_INVALIDO' });
    }
    return res.status(500).json({ error: 'Error interno.', codigo: 'ERROR_INTERNO' });
  });

  return app;
}

module.exports = { createApp };
