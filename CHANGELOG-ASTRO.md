# Migración a Astro Build

## Resumen

Se migró el proyecto de un único `index.html` con CSS/JS inline a un proyecto **Astro** con `output: 'static'`, manteniendo la misma funcionalidad y apariencia.

## Cambios realizados

### 1. Inicialización del proyecto

- **`package.json`** agregado con dependencia `astro` y scripts:
  - `dev` → `astro dev` (servidor de desarrollo)
  - `build` → `astro build` (genera HTML/CSS/JS estáticos en `dist/`)
  - `preview` → `astro preview` (previsualiza el build)

### 2. Configuración de Astro

- **`astro.config.mjs`** creado con:
  - `output: 'static'` — genera sitio estático (sin SSR)
  - `site` — URL base del sitio (cambiar al desplegar)

### 3. Estructura de directorios

```
web-qlite/
├── public/             # Archivos estáticos (se copian tal cual a dist/)
│   └── app.js          # Lógica JS (módulo ES, importa SQLite WASM desde CDN)
├── src/
│   ├── pages/
│   │   └── index.astro # Página principal
│   └── styles/
│       └── app.css     # Estilos CSS
├── dist/               # Generado por `astro build`
├── astro.config.mjs
├── package.json
└── CHANGELOG-ASTRO.md
```

### 4. Separación de archivos

| Archivo original (`index.html`) | Nuevo archivo | Notas |
|---|---|---|
| CSS inline en `<style>` | `src/styles/app.css` | Importado desde `index.astro` |
| JS inline en `<script>` | `public/app.js` | Referenciado como `/app.js` |
| HTML completo | `src/pages/index.astro` | Contenido HTML con frontmatter para importar CSS |

### 5. Detalles de migración

- **CSS**: Se extrajo a `src/styles/app.css` y se importa en el frontmatter de `index.astro`. Astro lo minifica e inlinea automáticamente en el HTML final.
- **JS**: Se movió a `public/app.js` (no a `src/`) porque importa SQLite WASM desde CDN (`https://cdn.jsdelivr.net/...`), y Vite/Astro no pueden bundlear módulos remotos. Al estar en `public/`, se copia literal a `dist/app.js`.
- **HTML**: La estructura HTML se mantiene idéntica. El archivo `.astro` solo añade el frontmatter `--- import '../styles/app.css'; ---` para la gestión del CSS.

### 6. Comandos disponibles

```bash
npm run dev       # Desarrollo con hot-reload
npm run build     # Build estático en dist/
npm run preview   # Previsualizar build localmente
```

### 7. Cómo usar

1. `npm install` (ya ejecutado)
2. `npm run dev` — abre `http://localhost:4321`
3. `npm run build` — genera `dist/` listo para deploy

### 8. Notas adicionales

- No se requiere configuración adicional de Vite.
- Para producción, cambiar la propiedad `site` en `astro.config.mjs` a la URL real.
- El WASM de SQLite se carga desde CDN, por lo que se necesita conexión a internet.
- Si se quiere funcionamiento offline, descargar `@sqlite.org/sqlite-wasm` a `public/` y actualizar el import en `public/app.js`.
