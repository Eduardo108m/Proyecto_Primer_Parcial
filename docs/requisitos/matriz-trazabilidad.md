# Matriz de Trazabilidad · CHG-001

| Req / Contrato | Implementación | Pruebas automatizadas | Evidencia / Commit |
| :--- | :--- | :--- | :--- |
| Salud `/health` | `src/app.js` | `test/infra.test.js` | `f8958f5` · `3001`/`3002` |
| RF-01 `POST /productos` | `src/producto.js`, `src/app.js` | `test/productos.test.js` | `d195c49`, `8c903d8`, `6adac1d` |
| RF-02 `GET /productos` | `src/app.js` | `test/productos.test.js` | `8c903d8`, `482e750` |
| RF-03 Stock bajo y UI | `src/producto.js`, `src/app.js`, `src/public/*` | `test/productos.test.js`, `test/ui.test.js` | `5ee52bf`, `482e750` |
