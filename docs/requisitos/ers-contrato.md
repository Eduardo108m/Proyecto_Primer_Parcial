# Especificación de Requisitos (ERS), Diseño y Contrato API

## 1. Alcance y límites del sistema
Aplicación Node.js/Express para registro y consulta en memoria de equipos tecnológicos e interfaz web.
- **Almacenamiento volátil:** Cada instancia de `createApp()` inicia vacía e independiente; reiniciar o hacer rollback no conserva datos previos.
- **Fuera de alcance:** Precio, SKU, ventas, login y base de datos persistente.

## 2. Requisitos Funcionales
### RF-01 · Crear producto (`POST /productos`)
- Entrada JSON: `{ "nombre": <string>, "stock": <integer> }`.
- `nombre`: tipo `string`, pasa por `.trim()`, longitud entre `1` y `100` puntos de código Unicode (`Array.from(nombreTrim).length`).
- `stock`: entero estricto (`Number.isInteger`) entre `0` y `2147483647` (sin coerción de strings, decimales ni negativos).
- Salida: `201 Created` con `{ "id", "nombre", "stock" }` o `400 Bad Request` sin alterar el estado.

### RF-02 · Consultar productos (`GET /productos`)
- Devuelve `200 OK` con arreglo JSON de productos (`[]` al inicio); tras un rechazo `400` conserva intacto el estado anterior.

### RF-03 · Stock bajo (`GET /productos/stock-bajo`) e Interfaz Web
- Parámetro `umbral` opcional (predeterminado `5` en API). Debe ser entero decimal canónico (`"0"` o `/^[1-9][0-9]*$/`) de `0` a `2147483647`; rechaza repetidos, `+`, ceros a la izquierda, decimales o texto con `400`.
- Devuelve `200 OK` con productos donde `stock <= umbral`.
- Interfaz Web (`GET /`): inicia con umbral `3`, permite registrar equipos, listar todo y filtrar con **Solo stock bajo** + **Consultar**.

## 3. Contrato de Salud, Errores y Diseño
- `GET /health`: `200` con `{ "estado": "ok", "revision": "<BUILD_SHA|local>" }`.
- Errores (`400`/`404`/`413`): `{ "error": "...", "codigo": "..." }` (`JSON_INVALIDO`, `PAYLOAD_EXCEDIDO`, `NOMBRE_INVALIDO`, `STOCK_INVALIDO`, `UMBRAL_INVALIDO`, `RUTA_NO_ENCONTRADA`).
- Módulos: `src/errores.js`, `src/producto.js`, `src/app.js`, `src/server.js`, `src/public/*`.
