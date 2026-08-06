# ADN de la Salsa — Sitio web

Página web hecha en React + Vite para el proyecto universitario "ADN de la Salsa",
basada en el contenido de la presentación y en la estructura de secciones de
donamaria.com.mx (inicio, quiénes somos, productos, usos, misión/visión, contacto).

## Cómo correrlo

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## Compilar para producción

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  components/   -> una sección por archivo (Navbar, Hero, About, Products, Benefits, Uses, MissionVision, Contact, Footer)
  App.jsx        -> arma la página uniendo todas las secciones
  App.css        -> estilos de marca (colores, tipografías, layout)
  index.css      -> reset y variables globales
public/
  logo.png       -> logo de la marca
```
