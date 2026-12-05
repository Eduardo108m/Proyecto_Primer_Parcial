# Plan Proporcional de Gestión de la Configuración de Software (PP1)

## 1. Propósito y alcance
Controlar los Elementos de Configuración (EC) del sistema académico de inventario de equipos tecnológicos (API Node.js, interfaz web, pruebas automatizadas, workflows de GitHub Actions, contenedor Docker y documentación) durante el Parcial 1.

## 2. Organización del equipo (4 integrantes, rotación semanal)
Los tres frentes obligatorios de la práctica se distribuyen entre los cuatro integrantes, manteniendo revisión cruzada y dominio común de todo el sistema:

| Rol | Responsabilidad principal | Integrante asignado (PP1) |
| :--- | :--- | :--- |
| Análisis y Configuración (GCS) | Catálogo EC, ERS, diseño/contrato, CHG-001, manifiesto LB-PP1 y actas | Integrante 1 (completar nombre) |
| Implementación Backend y Pruebas | Desarrollo API REST (RF-01, RF-02, RF-03) y suite de 63 pruebas | Victor Hidalgo (`Eduardo108m`) |
| Implementación Frontend y Manuales | Interfaz web de inventario, pruebas hasta 65 verdes y README | Integrante 3 (completar nombre) |
| Verificación, CI/CD y Operación | VM Ubuntu 24.04 (3001/3002), runner, revisión de PR, promoción y rollback | Integrante 4 (completar nombre) |

## 3. Estrategia de ramas y flujo obligatorio
- `main`: línea base aprobada y candidata a promoción en staging (`3001`) y producción (`3002`).
- `develop`: rama de integración continua (despliegue automático a staging). **Nunca se elimina.**
- `feature/registro-equipos`: rama temporal de desarrollo para `CHG-001` mediante 3 commits incrementales.

Flujo obligatorio:
1. Infraestructura starter `/health` comprobada en CI, `3001` y `3002`.
2. Tres commits incrementales en `feature/registro-equipos` (rojo 404 → 63 pruebas API → 65 pruebas UI).
3. Pull Request `feature/registro-equipos` → `develop` revisado y aprobado por persona distinta al autor.
4. Pull Request `develop` → `main` revisado sobre el último SHA y fusionado con **Create a merge commit** (conservando `develop`).
5. Promoción del mismo artefacto de `main` primero a `staging` (`3001`) y luego a `production` (`3002`), más prueba de rollback y restauración.
6. Sincronización `main` → `develop` y cierre del manifiesto `LB-PP1`.

## 4. Control de cambios y reglas de revisión
- Ningún cambio funcional ingresa sin solicitud analizada (`CHG-XXX`), análisis de impacto y decisión registrada.
- Prohibida la autoaprobación de Pull Requests.
- Todos los recursos se referencian con rutas relativas; se excluyen `node_modules/`, `coverage/`, `dist/`, `.env` y cachés.
