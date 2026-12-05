const request = require('supertest');
const { createApp } = require('../src/app');

describe('Interfaz web de inventario', () => {
  test('GET / sirve el HTML con umbral inicial 3 y filtro de stock bajo', async () => {
    const res = await request(createApp()).get('/');
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toMatch(/text\/html/);
    expect(res.text).toContain('value="3"');
    expect(res.text).toContain('Solo stock bajo');
  });

  test('GET /app.js y /styles.css sirven los recursos estáticos', async () => {
    const app = createApp();
    const js = await request(app).get('/app.js');
    const css = await request(app).get('/styles.css');
    expect(js.status).toBe(200);
    expect(css.status).toBe(200);
  });
});
