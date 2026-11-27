# DragonBall PWA

Aplicación Web Progresiva (PWA) desarrollada en **Angular 22** que consume la API REST oficial de **Dragon Ball** (`https://dragonball-api.com/api`) para consultar personajes, filtros por raza/género/afiliación, transformaciones, planetas y trabajar sin conexión mediante Service Worker.

## Características principales

- **Consumo REST de Dragon Ball API**:
  - Catálogo paginado de personajes (`GET /characters`)
  - Búsqueda y filtros (`name`, `race`, `gender`, `affiliation`)
  - Vista de detalle (`GET /characters/:id`) con selector interactivo de transformaciones y planeta de origen
  - Catálogo de planetas (`GET /planets` y `GET /planets/:id`) con modal de personajes nativos
- **Capacidades PWA**:
  - Manifiesto web (`public/manifest.webmanifest`) con iconos personalizados de la Esfera del Dragón de 4 estrellas (72×72 a 512×512 px)
  - Service Worker de Angular (`ngsw-config.json`) con estrategias `prefetch`, `freshness` (API JSON) y `performance` (imágenes)
  - Indicador en tiempo real de estado `Online` / `Offline` y banner informativo sin conexión
  - Botón **Instalar App** integrado con `beforeinstallprompt` y aviso de nueva versión (`SwUpdate`)

## Scripts disponibles

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm start

# Ejecutar pruebas unitarias (Vitest)
npm test -- --watch=false

# Compilar versión de producción (incluye Service Worker)
npm run build
```

## Probar la PWA en producción localmente

El Service Worker de Angular solo se activa en compilaciones de producción servidas por HTTP/HTTPS:

```bash
npm run build
npx http-server dist/DragonBall/browser -p 4205 -c-1
```

## Documentación técnica

El informe técnico completo con capturas de evidencia se encuentra en [`Documentacion_Tecnica_DragonBall_PWA.pdf`](./Documentacion_Tecnica_DragonBall_PWA.pdf).
