# AURA PRO Wireless – Ficha de producto tecnológico

## Descripción

AURA PRO Wireless es una página web de presentación de un producto tecnológico, desarrollada como actividad práctica de diseño y desarrollo de interfaces web.

El proyecto simula la ficha de producto de una tienda online, utilizando un diseño moderno, minimalista y responsive.

El producto presentado son unos auriculares inalámbricos premium, con información sobre sus características, imágenes, precio y opiniones de clientes.

## Tecnologías utilizadas

- **React:** creación de la interfaz mediante componentes.
- **Vite:** entorno de desarrollo y construcción del proyecto.
- **Tailwind CSS:** diseño y maquetación mediante clases de utilidad.
- **JavaScript:** lógica e interactividad de los componentes.

## Funcionalidades

- Cabecera con logotipo y menú de navegación responsive.
- Menú hamburguesa para dispositivos móviles.
- Galería de imágenes interactiva con miniaturas.
- Información del producto: nombre, precio, valoración y descripción.
- Selector interactivo de colores.
- Tabla de especificaciones técnicas.
- Tres tarjetas con opiniones de clientes.
- Diseño adaptable a móviles, tablets y ordenadores.
- Efectos hover y transiciones en elementos interactivos.

## Estructura del proyecto

```text
ficha-producto/
│
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Gallery.jsx
│   │   ├── ProductInfo.jsx
│   │   ├── Specs.jsx
│   │   └── Reviews.jsx
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Instalación y ejecución

Para ejecutar el proyecto en local, sigue estos pasos:

1. Clonar el repositorio:

```bash
git https://github.com/Mar-0601/ficha-producto-tailwind.git
```

2. Entrar en la carpeta del proyecto:

```bash
cd ficha-producto
```

3. Instalar las dependencias:

```bash
npm install
```

4. Iniciar el servidor de desarrollo:

```bash
npm run dev
```

5. Abrir en el navegador la dirección que proporciona Vite, normalmente `http://localhost:5173/`.

## Componentes principales

- **Header:** cabecera y navegación de la página.
- **Gallery:** galería interactiva de imágenes del producto.
- **ProductInfo:** información general y selector de color.
- **Specs:** tabla de especificaciones técnicas.
- **Reviews:** opiniones y valoraciones de clientes.

## Diseño responsive

La interfaz se ha desarrollado utilizando las clases responsive de Tailwind CSS para adaptar la distribución y los tamaños de los elementos a diferentes dispositivos:

- Móviles.
- Tablets.
- Ordenadores.

## Autoría

Proyecto realizado como actividad práctica del ciclo formativo de Desarrollo de Aplicaciones Web (DAW).
