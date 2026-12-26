# Portafolio de Eduardo Ramírez

Portafolio estático y adaptable hecho con HTML, CSS y JavaScript. La página principal se despliega directamente desde `index.html`; no necesita Node.js, dependencias ni compilación.

## Estructura

```text
.
├── index.html
├── assets/
│   ├── icons.svg
│   ├── css/portfolio.css
│   ├── js/portfolio.js
│   └── images/
│       ├── profile/
│       ├── organizations/
│       └── technologies/
├── demo-react/
│   ├── index.html
│   ├── assets/
│   ├── icons.svgdemo.js
│   ├── assets/
│   ├── icons.svgdemo.css
│   ├── favicon.svg
│   └── icons.svg
└── README.md
```

El portafolio principal usa HTML, CSS y JavaScript nativo; no usa React. `demo-react/` es una aplicación independiente que se publica como demo enlazada desde la sección de proyectos. Su HTML crea el elemento `#root` y `assets/demo.js` monta ahí la aplicación React. El bundle usa React Router y consulta DummyJSON para listar, buscar, filtrar por categoría y ver productos; también envía solicitudes de creación, edición y eliminación, que DummyJSON simula sin conservar los cambios. `demo.js` está formateado para inspección, pero sigue siendo un bundle compilado. El código fuente de React vive en [su repositorio independiente](https://github.com/ramirez5310xp/react-products).

## Ejecutar localmente

Abre `index.html` en un navegador o inicia un servidor estático en la carpeta raíz. Para probar la demo React, sirve también la ruta `demo-react/` desde el mismo origen.

## Contenido

- Perfil, habilidades, experiencia, formación y contacto.
- Proyectos con filtros y ventanas de detalle.
- Tema claro y oscuro, navegación adaptable y controles de teclado.
- Demo React de productos publicada en una subruta.