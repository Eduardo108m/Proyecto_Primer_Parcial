# Catálogo de Elementos de Configuración (EC)

Todas las rutas son relativas a la raíz del repositorio (`Proyecto-P1`).

| ID EC | Elemento de Configuración | Ruta relativa | Categoría | Estado inicial |
| :--- | :--- | :--- | :--- | :--- |
| EC-01 | Manifiesto de paquete Node | `package.json` | Configuración | En línea base starter |
| EC-02 | Bloqueo de dependencias | `package-lock.json` | Configuración | En línea base starter |
| EC-03 | Plantilla de variables de entorno | `.env.example` | Configuración | Nuevo (Fase 1) |
| EC-04 | Reglas de análisis estático | `eslint.config.js` | Calidad | En línea base starter |
| EC-05 | Exclusiones de Git y Docker | `.gitignore`, `.dockerignore` | Configuración | En línea base starter |
| EC-06 | Definición de contenedor | `Dockerfile` | Despliegue | En línea base starter |
| EC-07 | Pipeline CI/CD y promoción | `.github/workflows/ci.yml`, `.github/workflows/promover.yml` | CI/CD | En línea base starter |
| EC-08 | Scripts de verificación y entrega | `scripts/*.sh`, `scripts/*.js` | Operación | En línea base starter |
| EC-09 | Aplicación Express y servidor | `src/app.js`, `src/server.js` | Código fuente | En línea base starter |
| EC-10 | Interfaz web del inventario | `src/public/` | Código fuente | Planificado (CHG-001) |
| EC-11 | Suite de pruebas automatizadas | `test/*.test.js` | Verificación | Parcial (`infra.test.js`) |
| EC-12 | Plan proporcional de GCS | `docs/gcs/plan-gcs.md` | Documentación | Nuevo (Fase 1) |
| EC-13 | Catálogo de EC | `docs/gcs/catalogo-ec.md` | Documentación | Nuevo (Fase 1) |
| EC-14 | ERS, diseño y contrato API | `docs/requisitos/ers-contrato.md` | Requisitos/Diseño | Nuevo (Fase 1) |
| EC-15 | Expediente de cambio CHG-001 | `docs/cambios/CHG-001.md` | Control cambios | Nuevo (Fase 1) |
| EC-16 | Matriz RF - Prueba - Resultado | `docs/requisitos/matriz-trazabilidad.md` | Verificación | Planificado (Fase 2/6) |
| EC-17 | Manifiesto LB-PP1 y Acta | `docs/linea-base/LB-PP1.md`, `docs/linea-base/acta-revision.md` | Línea base | Planificado (Fase 6) |
| EC-18 | Manual de instalación y uso | `README.md` | Documentación | En actualización |
