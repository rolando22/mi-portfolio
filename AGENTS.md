# Guía del repositorio para agentes

Este es un portafolio personal del lado del cliente. Use los archivos versionados como fuente
de referencia; `README.md` está vacío. Las observaciones siguientes describen el repositorio actual,
no constituyen un requisito de introducir nuevas herramientas ni de reorganizarlo.

## Comandos existentes

Todos los comandos siguientes están declarados en `package.json`, en la raíz, bajo `scripts`.
Ejecútelos desde la raíz del repositorio con las dependencias ya disponibles.

| Comando | Script exacto | Propósito / precaución |
| --- | --- | --- |
| `npm run dev` | `vite` | Iniciar el servidor de desarrollo. |
| `npm run build` | `vite build` | Ejecutar la compilación de producción; modifica la salida generada. |
| `npm run predeploy` | `npm run build` | Delegar en el script de compilación. |
| `npm run deploy` | `gh-pages -d dist` | Publicar `dist`; el despliegue no es un paso de validación local. |
| `npm run lint` | `eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0` | Comprobar JS/JSX sin correcciones automáticas; las directivas de desactivación no utilizadas y las advertencias son relevantes. |
| `npm run preview` | `vite preview` | Previsualizar localmente la salida compilada. |

- Verificación durante la creación original de esta documentación: `npm run lint` se completó
  correctamente sin diagnósticos. No se observaron fallos de lint existentes.
- `dev`, `build`, `predeploy`, `deploy` y `preview` **no se ejecutaron**.
  No se validaron el comportamiento de compilación/ejecución ni el contenido existente de `dist`.
  Se omitieron para evitar cambios generados, servidores y operaciones remotas.
- No se encontraron scripts de pruebas, dependencias de un ejecutor de pruebas, pruebas versionadas, configuración de formateo
  ni flujos de CI versionados. No invente comandos de pruebas ni de formateo.
- `package.json` no tiene campos `engines` ni `packageManager`; no se encontró ningún archivo versionado
  de versión del entorno de ejecución. Las versiones requeridas de Node/npm **no están verificadas**.
- `package-lock.json` existe localmente, pero está ignorado y no está versionado
  (`.gitignore`); no establece un requisito compartido de entorno de ejecución/versión.

## Mapa del código fuente

| Ubicación | Función |
| --- | --- |
| `index.html` | HTML raíz, `#root`, icono del sitio y punto de entrada `/src/main.jsx`. |
| `src/main.jsx` | Monta `App` dentro de `React.StrictMode`; importa el CSS global. |
| `src/App.jsx` | Compone `HashRouter`, `AppLayout`, `Header` y `AppRoutes`. |
| `src/routes/AppRoutes.jsx` | Rutas: `/`, `/about`, `/portfolio`, `/portfolio/:technology`, `/skills`. |
| `src/pages/*/index.jsx` | Páginas Home, About, Portfolio, Projects y Skills. |
| `src/components/*/index.jsx` | Header, tarjetas, listas e iconos/logotipos SVG en línea. |
| `src/layouts/AppLayout/index.tsx` | Contenedor compartido, con `AppLayout.css` adyacente. |
| `src/data/projects.js` | Grupos de proyectos, descripciones, importaciones de imágenes y URLs de repositorios/demostraciones. |
| `src/data/skills.js` | Contenido de habilidades renderizado por la página Skills. |
| `src/hooks/useEffectElement.js` | Efecto de aparición basado en IntersectionObserver. |
| `src/assets/` | Capturas PNG importadas de los proyectos e imagen de respaldo. |
| `public/vite.svg` | Recurso público del icono del sitio referenciado por `index.html`. |

## Convenciones observadas

- `package.json` declara módulos ES, React/React DOM `^18.2.0` y
  React Router DOM `^6.14.2`; son rangos declarados, no versiones instaladas
  verificadas. `vite.config.js` usa `@vitejs/plugin-react-swc`.
- Los componentes y las páginas usan directorios PascalCase, exportaciones de funciones con nombre,
  archivos de entrada `index.jsx` y archivos CSS simples adyacentes. Ejemplos:
  `src/components/ProjectCard/` y `src/pages/Home/`.
- Las importaciones son relativas. Hay exportaciones de tipo barrel en `src/components/index.js`,
  `src/pages/index.js` y `src/layouts/index.ts`; también se usan importaciones directas
  de directorios. Siga el patrón del código cercano en lugar de imponer uno globalmente.
- La mayor parte del código fuente es JS/JSX, pero la entrada y el barrel del diseño usan TSX/TS.
  No se declaran configuración de TypeScript, dependencia del compilador de TypeScript ni script
  de comprobación de tipos. El script de lint se aplica a JS/JSX, no a esos archivos TS/TSX.
- Los estilos son CSS global, no CSS Modules. Los nombres de clase suelen usar prefijos de página/componente
  como `Header-*` y `Projects-*`; también existen clases genéricas.
  `src/index.css` contiene los valores predeterminados globales; `src/App.css` define las clases de aparición.
- El comportamiento adaptable se escribe con consultas de medios de CSS, por ejemplo en
  `Header.css` y `ProjectCard.css`. Compruebe conjuntamente el marcado y los estilos relacionados.
- El formato es inconsistente: hay sangrías de dos y cuatro espacios y ambos estilos
  de comillas (`ProjectCard/index.jsx`, `Header/index.jsx`, `AppRoutes.jsx`).
  Preserve el estilo del código cercano; no realice cambios de formato ajenos a la tarea.
- Los textos existentes de la interfaz y las descripciones del portafolio están en español. Preserve ese idioma
  al ampliar el contenido existente, salvo que se solicite una traducción.
- Las listas usan renderizado basado en datos y claves `id`. `crypto.randomUUID()` proporciona
  los IDs de los datos de proyectos/habilidades, del menú Header y de las entradas de tecnologías de Portfolio.
- `.eslintrc.cjs` extiende los conjuntos de reglas recomendados de ESLint, React, el entorno de ejecución de JSX y React
  Hooks, con una regla de advertencia de React Refresh. Ignora `dist` y el propio archivo.
  Varios componentes de tarjetas/listas contienen supresiones explícitas de reglas de prop-types;
  no las considere un motivo para desactivar reglas globalmente.

## Restricciones importantes y pautas de edición

- Mantenga coordinadas las configuraciones de enrutamiento y despliegue. `src/App.jsx` usa
  `HashRouter`; `vite.config.js` establece `base: '/mi-portfolio/'`; `package.json`
  declara `homepage: 'https://rolando22.github.io/mi-portfolio/#/'` y un script de
  despliegue con `gh-pages`. Esto muestra la intención de despliegue, no demuestra que
  el despliegue funcione. No publique sin autorización explícita.
- Los títulos de tecnologías en `src/pages/Portfolio/index.jsx` se convierten en segmentos de URL
  en minúsculas en `TechnologyCard/index.jsx`. Manténgalos alineados con las claves de proyectos:
  `angular`, `nodejs`, `react` y `html-css` en `src/data/projects.js`.
  `src/pages/Projects/index.jsx` accede directamente a `projects[technology]` sin
  protección frente a claves desconocidas; ese código no maneja URLs arbitrarias de tecnologías.
- Mantenga las entradas de proyectos compatibles con `ProjectList`/`ProjectCard`: `id`,
  `title`, `imgUrl`, `description`, `repoUrl` y `demoUrl`. Un `demoUrl` vacío
  oculta el enlace de demostración. Preserve las rutas de las capturas importadas al editar el contenido.
- `useEffectElement` reemplaza todo el atributo `class` del elemento observado
  por su argumento `styles`. Incluya la clase base como lo hacen las llamadas existentes;
  coordínela con `.effect` / `.effect2` en `src/App.css`.
- Las APIs del navegador utilizadas incluyen `IntersectionObserver` y `crypto.randomUUID()`.
  No se ha probado la compatibilidad con navegadores; no se encontró una matriz de compatibilidad.
- Home enlaza a perfiles sociales externos; About enlaza a un CV alojado
  externamente (`src/pages/Home/index.jsx`, `src/pages/About/index.jsx`). No hay ningún archivo local de CV
  versionado. No se comprobaron de forma remota los enlaces externos ni el comportamiento de descarga.
- No se encontraron llamadas a `fetch`/Axios ni referencias a `import.meta.env`/`process.env`
  en el código fuente, ni ningún archivo versionado de configuración del entorno. Los nombres de APIs/frameworks
  en `src/data/projects.js` y `src/data/skills.js` describen el contenido del portafolio,
  no dependencias ni servicios adicionales requeridos por este repositorio.
- `.gitignore` excluye `node_modules`, `dist`, `dist-ssr`, `*.local` y el
  archivo de bloqueo de dependencias. No edite la salida generada ni las dependencias para realizar cambios en el código fuente.
  En tareas exclusivamente de documentación, evite compilaciones/instalaciones y preserve la salida existente.
- Informe de la validación realmente realizada, no de la supuesta: una ejecución correcta de lint no
  demuestra una compilación exitosa, el comportamiento en el navegador, la seguridad de tipos ni un despliegue correcto.
