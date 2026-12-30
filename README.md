# Portafolio de Eduardo Ramírez

Portafolio estático y adaptable hecho con HTML, CSS y JavaScript. La página principal se despliega desde `index.html` y no necesita dependencias ni compilación.

## Estructura

```text
.
├── index.html
├── assets/
│   ├── icons.svg
│   ├── css/
│   │   └── portfolio.css
│   ├── js/
│   │   └── portfolio.js
│   └── images/
│       ├── profile/
│       ├── organizations/
│       └── technologies/
├── demo-react/
│   ├── index.html
│   ├── favicon.svg
│   ├── icons.svg
│   └── assets/
│       ├── demo.js
│       └── demo.css (compilación de Vite)
└── README.md
```

El portafolio principal usa HTML, CSS y JavaScript nativo. Sus secciones se muestran como paneles de página; el menú lateral vertical con botón hamburguesa, las flechas izquierda/derecha y el historial del navegador permiten cambiar entre ellas. El menú inicia expandido; al seleccionar una sección se contrae a una barra de íconos con etiquetas flotantes al pasar el cursor. El botón alterna entre la barra compacta y el menú con etiquetas, y el contenido se desplaza para dejarle espacio.

`demo-react/` es una aplicación independiente enlazada desde la sección de proyectos. Su HTML crea `#root` y carga el bundle compilado de React. Consulta DummyJSON para listar, buscar, filtrar y ver productos; las operaciones de creación, edición y eliminación son simuladas y no se guardan en el servicio.

El código fuente de React vive en el repositorio hermano `react-products/`. Para actualizar la demo publicada, ejecuta `npm run build` desde ese repositorio y copia el contenido de `dist/` a `demo-react/`. Vite debe conservar la ruta base `/Eduardo_Ramirez/demo-react/`. GitHub Pages publica la carpeta `demo-react/` desde este repositorio; los cambios en `react-products/` por sí solos no actualizan la demo.

```powershell
# Desde la carpeta react-products
npm run build
Copy-Item -Path .\dist\* -Destination ..\Eduardo_Ramirez_Full_Stack_Java_.NET\demo-react\ -Recurse -Force
```

## Ejecutar localmente

Abre `index.html` en un navegador o sirve la carpeta raíz con cualquier servidor estático.

## Contenido

- Perfil, habilidades, experiencia, formación y contacto.
- Navegación horizontal entre secciones, con transiciones y estado activo.
- Filtros y ventana de detalles para proyectos.
- Tema claro y oscuro, controles por teclado y diseño adaptable.
- Demo React publicada dentro de una subruta.
