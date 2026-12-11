# Portafolio de Rolando

Portafolio personal de Rolando Rafael Castañon Fernández, desarrollador full-stack JavaScript. Este sitio web del lado del cliente presenta su perfil, experiencia profesional, habilidades y proyectos destacados. El contenido del sitio está en español.

**URL:** [rolando22.github.io/mi-portfolio/#/](https://rolando22.github.io/mi-portfolio/#/)

## Primeros pasos

Utilice Node.js 22.x (`>=22.0.0 <23.0.0`, según lo declarado en `package.json`) y npm. Desde la raíz del repositorio:

```bash
npm install
npm run dev
```

Abra la URL local que muestra el servidor de desarrollo.

## Secciones

| Sección | Ruta | Contenido |
| --- | --- | --- |
| Inicio | `/` | Presentación y enlaces a GitHub y LinkedIn. |
| Acerca de | `/about` | Perfil profesional, datos personales y enlace externo al CV. |
| Habilidades | `/skills` | Tecnologías, herramientas y prácticas de desarrollo organizadas por categorías. |
| Currículum | `/curriculum` | Experiencia profesional con cargos, fechas y descripciones. |
| Portafolio | `/portfolio` | Categorías de proyectos: Angular, NodeJS, React y HTML-CSS. |
| Proyectos | `/portfolio/:technology` | Tarjetas de proyectos con descripciones, capturas, enlaces a repositorios y demostraciones cuando están disponibles. |

Las rutas utilizan el `HashRouter` configurado en `src/App.jsx`, por ejemplo `#/curriculum`. Los segmentos de tecnología admitidos son `angular`, `nodejs`, `react` y `html-css`.

## Tecnologías utilizadas

- **Dependencias de la aplicación:** React y React DOM (`^18.2.0`), React Router DOM (`^6.14.2`).
- **Herramientas de desarrollo:** Vite con el complemento React SWC, ESLint y `gh-pages` para la publicación.
- **Código fuente:** Principalmente JavaScript/JSX con CSS convencional; el diseño compartido también utiliza archivos TS/TSX.

Estos rangos de dependencias provienen de `package.json`, no de una comprobación de las versiones instaladas. Las tecnologías mencionadas en las descripciones de proyectos, habilidades o experiencia profesional describen el trabajo del desarrollador; no son necesariamente dependencias de este portafolio.

## Comandos

Los siguientes scripts están declarados en `package.json`. Ejecútelos desde la raíz del repositorio.

| Comando | Script | Propósito |
| --- | --- | --- |
| `npm run dev` | `vite` | Iniciar el servidor de desarrollo. |
| `npm run build` | `vite build` | Generar la compilación de producción en `dist`. |
| `npm run predeploy` | `npm run build` | Compilar el sitio antes de publicarlo. |
| `npm run deploy` | `gh-pages -d dist` | Publicar el contenido de `dist`; es una operación de publicación remota, no un paso de validación. |
| `npm run lint` | `eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0` | Comprobar archivos JS/JSX sin correcciones automáticas. |
| `npm run preview` | `vite preview` | Previsualizar localmente una compilación de producción existente. |

## Estructura del código y personalización

| Ruta | Propósito / qué editar |
| --- | --- |
| `index.html`, `public/javascript.svg` | Título de la página, punto de entrada HTML e icono del sitio. |
| `src/main.jsx`, `src/App.jsx` | Montaje de la aplicación, diseño compartido, navegación y enrutador. |
| `src/routes/AppRoutes.jsx` | Rutas de las páginas; coordine los cambios con `src/components/Header/index.jsx`. |
| `src/pages/` | Contenido de las páginas; edite `Home/index.jsx` para los enlaces a redes sociales y `About/index.jsx` para el perfil y el enlace externo al CV. |
| `src/data/projects.js`, `src/assets/` | Metadatos de proyectos y capturas importadas. |
| `src/data/skills.js`, `src/data/curriculum.js` | Categorías de habilidades y experiencia profesional. |
| `src/components/`, `src/layouts/` | Tarjetas, listas, iconos y navegación reutilizables, además del diseño compartido. |
| `src/index.css`, `src/App.css` | Estilos globales y efectos de aparición; los estilos de páginas y componentes se encuentran junto a sus archivos fuente. |

Al agregar proyectos, conserve los campos `id`, `title`, `imgUrl`, `description`, `repoUrl` y `demoUrl`. Un `demoUrl` vacío oculta el enlace de demostración. Mantenga las capturas importadas en `src/assets/` y las claves de categorías alineadas con los títulos convertidos a minúsculas en `src/pages/Portfolio/index.jsx`; la página de proyectos actualmente espera una clave de categoría conocida.

## Configuración del despliegue

El repositorio está configurado para GitHub Pages con:

- `HashRouter` en `src/App.jsx`.
- Ruta base de Vite `/mi-portfolio/` en `vite.config.js`.
- Página de inicio `https://rolando22.github.io/mi-portfolio/#/` en `package.json`.
- Un script `predeploy` para compilar y otro de publicación con `gh-pages -d dist`.

Mantenga estas configuraciones alineadas si cambia la ubicación de alojamiento. Ejecute `npm run deploy` únicamente cuando desee publicar y tenga acceso autorizado al destino. El script `predeploy` configurado compila el sitio antes del despliegue. Una compilación o previsualización local no verifica el despliegue remoto.

Edite los archivos fuente en lugar de la salida generada: Git ignora `dist` y `node_modules`. Actualmente también se ignora `package-lock.json`.
