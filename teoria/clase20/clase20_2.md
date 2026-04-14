# 🎮 Práctica: Web de PixelForge Studios

**En equipos de 3 · 2 mañanas**

---

## El encargo

PixelForge Studios es una empresa independiente de desarrollo de videojuegos. Acaban de publicar su tercer juego y necesitan una web corporativa que funcione perfectamente en móvil, tablet y desktop.

Les contratan como equipo de frontend.Les dan las especificaciones.

---

## Páginas y secciones

La web tiene **una sola página** (`index.html`) con estas secciones:

### 1. Navbar
- Logo de la empresa a la izquierda.
- Links de navegación: *Juegos*, *Estudio*, *Empleo*, *Contacto*.
- En **móvil**: menú hamburguesa que despliega los links.
- En **tablet y desktop**: links visibles en horizontal.

### 2. Hero
- Título grande: *"Creamos mundos. Tú los vives."*
- Subtítulo y un botón de llamada a la acción: *"Ver nuestros juegos"*.
- Una imagen o ilustración decorativa (puede ser un placeholder de color).
- En **móvil**: todo apilado y centrado.
- En **desktop**: texto a la izquierda, imagen a la derecha.

### 3. Catálogo de juegos
- 3 tarjetas, una por juego. Cada tarjeta tiene: imagen, título, género y un botón *"Ver más"*.
  - *NeonRun* — Plataformas / Acción
  - *Abyssal Protocol* — RPG / Ciencia ficción
  - *Hollow Farm* — Simulación / Pixel art
- En **móvil**: una tarjeta por fila.
- En **tablet**: dos por fila.
- En **desktop**: tres por fila.

### 4. Sobre el estudio
- Párrafo corto de presentación del equipo (inventado).
- Tres datos destacados en horizontal: *12 desarrolladores*, *3 juegos publicados*, *+500k jugadores*.
- En **móvil**: los datos apilados.
- En **desktop**: los tres datos en una fila.

### 5. Ofertas de empleo
- Dos ofertas: *Programador/a Unity* y *Artista 2D*.
- Cada oferta: título, descripción breve, modalidad (remoto/presencial) y botón *"Aplicar"*.
- En **móvil**: apiladas.
- En **desktop**: en dos columnas.

### 6. Footer
- Logo + copyright.
- Links a redes sociales: Twitter/X, Instagram, LinkedIn.
- En **móvil**: todo centrado y apilado.
- En **desktop**: logo a la izquierda, links a la derecha.

---

## Requisitos técnicos

- Mobile first: los estilos base son para móvil, se añade complejidad con `min-width`.
- Mínimo **3 breakpoints** distintos.
- La navbar debe tener el menú hamburguesa funcional en móvil (con Bootstrap o con JS puro).
- Las imágenes de los juegos pueden ser placeholders (`background-color` o [placeholder.com](https://placeholder.com)).
- Debe ser muy funcional y ordenado.

---


## Reto extra

Si terminan con tiempo:
- Añadan una **animación CSS** al hero que se active al cargar la página.
- Hagan que el navbar cambie de fondo al hacer scroll (necesitaran un poco de JS).
- Añade un modo oscuro con `@media (prefers-color-scheme: dark)`.