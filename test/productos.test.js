const request = require('supertest');
const { createApp } = require('../src/app');

let app;
const post = (b) => request(app).post('/productos').send(b);
const get = (u) => request(app).get(u);
beforeEach(() => { app = createApp(); });

describe('RF-01 POST /productos - válidos parte 1', () => {
  test('crea producto 201', async () => { const r = await post({ nombre: 'Router', stock: 2 }); expect(r.status).toBe(201); expect(r.body).toEqual({ id: 1, nombre: 'Router', stock: 2 }); });
  test('ids incrementales', async () => { const r1 = await post({ nombre: 'Switch', stock: 4 }); const r2 = await post({ nombre: 'Teclado', stock: 10 }); expect(r1.body.id).toBe(1); expect(r2.body.id).toBe(2); });
  test('recorta espacios', async () => { const r = await post({ nombre: '  Monitor  ', stock: 3 }); expect(r.status).toBe(201); expect(r.body.nombre).toBe('Monitor'); });
  test('nombre 1 char', async () => { const r = await post({ nombre: 'A', stock: 1 }); expect(r.status).toBe(201); expect(r.body.nombre).toBe('A'); });
  test('nombre 100 ASCII', async () => { const n = 'x'.repeat(100); const r = await post({ nombre: n, stock: 5 }); expect(r.status).toBe(201); expect(r.body.nombre).toBe(n); });
  test('nombre 100 Unicode', async () => { const r = await post({ nombre: '💻'.repeat(100), stock: 1 }); expect(r.status).toBe(201); expect(Array.from(r.body.nombre).length).toBe(100); });
});

describe('RF-01 POST /productos - válidos parte 2', () => {
  test('100 chars tras trim', async () => { const r = await post({ nombre: `  ${'a'.repeat(100)}  `, stock: 1 }); expect(r.status).toBe(201); expect(r.body.nombre.length).toBe(100); });
  test('stock mínimo 0', async () => { const r = await post({ nombre: 'Cable', stock: 0 }); expect(r.status).toBe(201); expect(r.body.stock).toBe(0); });
  test('stock máximo', async () => { const r = await post({ nombre: 'RJ45', stock: 2147483647 }); expect(r.status).toBe(201); expect(r.body.stock).toBe(2147483647); });
  test('no-store en POST', async () => { const r = await post({ nombre: 'Mouse', stock: 5 }); expect(r.status).toBe(201); expect(r.headers['cache-control']).toBe('no-store'); });
  test('aísla instancias', async () => { await post({ nombre: 'Laptop', stock: 2 }); const r = await request(createApp()).get('/productos'); expect(r.status).toBe(200); expect(r.body).toEqual([]); });
});

describe('RF-01 rechazos nombre (400)', () => {
  for (const [d, b] of [
    ['sin nombre', { stock: 3 }], ['null', { nombre: null, stock: 3 }],
    ['numérico', { nombre: 123, stock: 3 }], ['booleano', { nombre: true, stock: 3 }],
    ['arreglo', { nombre: ['Router'], stock: 3 }], ['objeto', { nombre: { t: 'R' }, stock: 3 }],
    ['vacío', { nombre: '', stock: 3 }], ['espacios', { nombre: '    ', stock: 3 }],
    ['tabs/saltos', { nombre: '\t\n ', stock: 3 }], ['101 ASCII', { nombre: 'a'.repeat(101), stock: 3 }],
    ['101 Unicode', { nombre: '💻'.repeat(101), stock: 3 }],
  ]) {
    test(`rechaza nombre ${d}`, async () => { const r = await post(b); expect(r.status).toBe(400); expect(r.body.codigo).toBe('NOMBRE_INVALIDO'); });
  }
  test('no altera estado al fallar nombre', async () => { await post({ nombre: 'Router', stock: 2 }); await post({ nombre: '  ', stock: 1 }); const l = await get('/productos'); expect(l.status).toBe(200); expect(l.body).toHaveLength(1); });
});

describe('RF-01 rechazos stock (400)', () => {
  for (const [d, b] of [
    ['sin stock', { nombre: 'Router' }], ['null', { nombre: 'Router', stock: null }],
    ['cadena', { nombre: 'Router', stock: '5' }], ['vacío', { nombre: 'Router', stock: '' }],
    ['true', { nombre: 'Router', stock: true }], ['false', { nombre: 'Router', stock: false }],
    ['arreglo', { nombre: 'Router', stock: [5] }], ['objeto', { nombre: 'Router', stock: { v: 5 } }],
    ['decimal 2.5', { nombre: 'Router', stock: 2.5 }], ['negativo -1', { nombre: 'Router', stock: -1 }],
    ['mayor a max', { nombre: 'Router', stock: 2147483648 }], ['flotante 0.1', { nombre: 'Router', stock: 0.1 }],
  ]) {
    test(`rechaza stock ${d}`, async () => { const r = await post(b); expect(r.status).toBe(400); expect(r.body.codigo).toBe('STOCK_INVALIDO'); });
  }
  test('no altera estado al fallar stock', async () => { await post({ nombre: 'Router', stock: 2 }); await post({ nombre: 'Switch', stock: -4 }); const l = await get('/productos'); expect(l.status).toBe(200); expect(l.body).toHaveLength(1); });
});

describe('RF-02 GET /productos', () => {
  test('vacío al inicio', async () => { const r = await get('/productos'); expect(r.status).toBe(200); expect(r.body).toEqual([]); });
  test('orden de alta', async () => { await post({ nombre: 'Router', stock: 2 }); await post({ nombre: 'Switch', stock: 8 }); const r = await get('/productos'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Router', stock: 2 }, { id: 2, nombre: 'Switch', stock: 8 }]); });
  test('conserva tras 400', async () => { await post({ nombre: 'Imp', stock: 1 }); await post({ nombre: '', stock: 5 }); const r = await get('/productos'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Imp', stock: 1 }]); });
  test('JSON y no-store', async () => { const r = await get('/productos'); expect(r.status).toBe(200); expect(r.headers['content-type']).toMatch(/application\/json/); expect(r.headers['cache-control']).toBe('no-store'); });
  test('incluye 0 y max', async () => { await post({ nombre: 'Cero', stock: 0 }); await post({ nombre: 'Max', stock: 2147483647 }); const r = await get('/productos'); expect(r.status).toBe(200); expect(r.body).toHaveLength(2); });
});

describe('RF-03 GET /productos/stock-bajo - válidos', () => {
  test('vacío sin datos', async () => { const r = await get('/productos/stock-bajo'); expect(r.status).toBe(200); expect(r.body).toEqual([]); });
  test('umbral defecto 5', async () => { await post({ nombre: 'Lim', stock: 5 }); await post({ nombre: 'Sup', stock: 6 }); const r = await get('/productos/stock-bajo'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Lim', stock: 5 }]); });
  test('stock igual umbral', async () => { await post({ nombre: 'Exacto', stock: 3 }); const r = await get('/productos/stock-bajo?umbral=3'); expect(r.status).toBe(200); expect(r.body).toHaveLength(1); });
  test('umbral 0', async () => { await post({ nombre: 'Agotado', stock: 0 }); await post({ nombre: 'Disp', stock: 1 }); const r = await get('/productos/stock-bajo?umbral=0'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Agotado', stock: 0 }]); });
  test('Router 2 excl umbral 1', async () => { await post({ nombre: 'Router', stock: 2 }); const r = await get('/productos/stock-bajo?umbral=1'); expect(r.status).toBe(200); expect(r.body).toEqual([]); });
  test('Router 2 incl umbral 3', async () => { await post({ nombre: 'Router', stock: 2 }); const r = await get('/productos/stock-bajo?umbral=3'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Router', stock: 2 }]); });
  test('umbral max', async () => { await post({ nombre: 'Srv', stock: 2147483647 }); const r = await get('/productos/stock-bajo?umbral=2147483647'); expect(r.status).toBe(200); expect(r.body).toHaveLength(1); });
  test('no-store stock-bajo', async () => { const r = await get('/productos/stock-bajo'); expect(r.status).toBe(200); expect(r.headers['cache-control']).toBe('no-store'); });
  test('no altera inventario', async () => { await post({ nombre: 'Switch', stock: 10 }); await get('/productos/stock-bajo?umbral=2'); const t = await get('/productos'); expect(t.status).toBe(200); expect(t.body).toHaveLength(1); });
});

describe('RF-03 GET /productos/stock-bajo - válidos', () => {
  test('vacío sin datos', async () => { const r = await get('/productos/stock-bajo'); expect(r.status).toBe(200); expect(r.body).toEqual([]); });
  test('umbral defecto 5', async () => { await post({ nombre: 'Lim', stock: 5 }); await post({ nombre: 'Sup', stock: 6 }); const r = await get('/productos/stock-bajo'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Lim', stock: 5 }]); });
  test('stock igual umbral', async () => { await post({ nombre: 'Exacto', stock: 3 }); const r = await get('/productos/stock-bajo?umbral=3'); expect(r.status).toBe(200); expect(r.body).toHaveLength(1); });
  test('umbral 0', async () => { await post({ nombre: 'Agotado', stock: 0 }); await post({ nombre: 'Disp', stock: 1 }); const r = await get('/productos/stock-bajo?umbral=0'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Agotado', stock: 0 }]); });
  test('Router 2 excl umbral 1', async () => { await post({ nombre: 'Router', stock: 2 }); const r = await get('/productos/stock-bajo?umbral=1'); expect(r.status).toBe(200); expect(r.body).toEqual([]); });
  test('Router 2 incl umbral 3', async () => { await post({ nombre: 'Router', stock: 2 }); const r = await get('/productos/stock-bajo?umbral=3'); expect(r.status).toBe(200); expect(r.body).toEqual([{ id: 1, nombre: 'Router', stock: 2 }]); });
  test('umbral max', async () => { await post({ nombre: 'Srv', stock: 2147483647 }); const r = await get('/productos/stock-bajo?umbral=2147483647'); expect(r.status).toBe(200); expect(r.body).toHaveLength(1); });
  test('no-store stock-bajo', async () => { const r = await get('/productos/stock-bajo'); expect(r.status).toBe(200); expect(r.headers['cache-control']).toBe('no-store'); });
  test('no altera inventario', async () => { await post({ nombre: 'Switch', stock: 10 }); await get('/productos/stock-bajo?umbral=2'); const t = await get('/productos'); expect(t.status).toBe(200); expect(t.body).toHaveLength(1); });
});

describe('RF-03 rechazos umbral y errores (400/404)', () => {
  for (const [d, q] of [
    ['cero izq', '05'], ['signo +', '%2B3'], ['negativo', '-1'],
    ['decimal', '3.0'], ['texto', 'abc'], ['vacío', ''],
    ['espacios', '%203'], ['repetido', '2&umbral=3'], ['excede max', '2147483648'],
  ]) {
    test(`rechaza umbral ${d}`, async () => { const r = await get(`/productos/stock-bajo?umbral=${q}`); expect(r.status).toBe(400); expect(r.body.codigo).toBe('UMBRAL_INVALIDO'); });
  }
  test('JSON malformado 400', async () => { const r = await request(app).post('/productos').set('Content-Type', 'application/json').send('{bad'); expect(r.status).toBe(400); expect(r.body.codigo).toBe('JSON_INVALIDO'); });
  test('body arreglo 400', async () => { const r = await post(['no-obj']); expect(r.status).toBe(400); expect(r.body.codigo).toBe('JSON_INVALIDO'); });
  test('ruta inexistente 404', async () => { const r = await get('/no-existe'); expect(r.status).toBe(404); expect(r.body.codigo).toBe('RUTA_NO_ENCONTRADA'); });
});
