# Guía de Contribución

Gracias por tu interés en contribuir a este portafolio profesional. Esta guía define las convenciones de ramas, commits, código y flujo de trabajo del repositorio.

## Requisitos previos

- **Node.js**: `>=22.23.4`
- **Gestor de paquetes**: `pnpm`

## Configuración local

```bash
pnpm install
pnpm dev
```

### Comandos útiles

| Comando | Descripción |
| :--- | :--- |
| `pnpm dev` | Inicia el servidor de desarrollo en `localhost:4321` |
| `pnpm build` | Compila el sitio para producción en `./dist/` |
| `pnpm preview` | Previsualiza localmente la compilación de producción |
| `pnpm astro check` | Verifica tipos y diagnósticos de Astro |

## Estrategia de branching (Trunk-Based Development)

Este repositorio sigue **Trunk-Based Development**:

- La rama principal es `main` y debe mantenerse siempre estable y lista para desplegar.
- Todo cambio se desarrolla en **ramas cortas** creadas desde `main` e integradas lo antes posible.
- Evita ramas de larga duración; divide cambios grandes en entregas pequeñas e incrementales.
- Elimina la rama una vez fusionada en `main`.

### Convención de nombres de ramas

Usa `kebab-case` en inglés con un prefijo según el tipo de cambio:

```text
<type>/<short-description>
```

| Prefijo | Uso | Ejemplo |
| :--- | :--- | :--- |
| `feat/` | Nueva funcionalidad o sección | `feat/add-projects-section` |
| `fix/` | Corrección de errores | `fix/mobile-navbar-overflow` |
| `docs/` | Cambios en documentación | `docs/update-contributing-guide` |
| `style/` | Ajustes visuales o de formato sin lógica | `style/refine-hero-spacing` |
| `refactor/` | Refactorización sin cambiar comportamiento | `refactor/simplify-layout-props` |
| `chore/` | Configuración, dependencias o mantenimiento | `chore/upgrade-astro` |

## Convenciones de commits

Los mensajes de commit deben escribirse en **inglés** siguiendo [Conventional Commits](https://www.conventionalcommits.org/):

```text
<type>(<optional-scope>): <short description>
```

### Tipos permitidos

- `feat`: nueva funcionalidad
- `fix`: corrección de un bug
- `docs`: documentación únicamente
- `style`: formato o estilos que no alteran la lógica
- `refactor`: cambio de código que no corrige un bug ni agrega funcionalidad
- `perf`: mejora de rendimiento
- `test`: creación o corrección de pruebas
- `chore`: tareas de mantenimiento, build o dependencias

### Reglas y ejemplos

- Usa modo imperativo, en minúsculas y sin punto final.
- Mantén la primera línea en máximo 72 caracteres.

```text
feat(projects): add project card component
fix(header): resolve focus trap on mobile menu
docs: add trunk-based development conventions
chore(deps): update astro to latest minor version
```

## Estándares de código

- **Idioma**: código, identificadores y commits en **inglés**.
- **Astro y TypeScript**: sigue las recomendaciones oficiales de Astro y respeta la configuración estricta de TypeScript (`astro/tsconfigs/strict`).
- **Formato y calidad**: mantén consistencia con el estilo, linters y formateo configurados en el proyecto.
- **Seguridad**: nunca commitees archivos `.env`, llaves privadas, tokens ni credenciales.

## Flujo para Pull Requests

1. Actualiza tu rama `main` local y crea una rama corta siguiendo la convención de nombres.
2. Implementa cambios enfocados en un único objetivo.
3. Verifica localmente antes de abrir el PR:
   ```bash
   pnpm build
   ```
4. Abre el Pull Request hacia `main` incluyendo:
   - Resumen breve de **qué** cambia y **por qué**.
   - Pasos para probarlo.
   - Capturas de pantalla si el cambio afecta la interfaz visual.
5. Una vez aprobado, integra el PR (preferiblemente con *Squash and merge*) y elimina la rama.
