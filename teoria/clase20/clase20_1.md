# Ejemplos Mobile First

---

## 1. Navbar → Menú hamburguesa

### ¿Por qué existe el menú hamburguesa?

Una barra de navegación con 4 o 5 links ocupa poco espacio en una pantalla ancha. En un móvil, esos mismos links en horizontal no caben — quedan aplastados o se salen del viewport. La solución estándar de la industria es ocultarlos y mostrar un botón (el icono ☰, llamado "hamburguesa") que los despliega al hacer click.

El patrón tiene dos partes:
- **CSS**: controla qué se muestra y cómo según el ancho de pantalla.
- **JS** (o Bootstrap): gestiona la interacción del botón para mostrar/ocultar el menú.

---

### Con Bootstrap

Bootstrap trae este componente listo. No necesitas escribir el JS ni el CSS — solo usar las clases correctas y entender qué hace cada una.

```html
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container">

    <!-- Logo: siempre visible -->
    <a class="navbar-brand" href="#">PixelForge Studios</a>

    <!-- Botón hamburguesa: Bootstrap lo oculta en pantallas grandes automáticamente -->
    <button class="navbar-toggler" type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menu-principal">
      <span class="navbar-toggler-icon"></span>
    </button>

    <!-- Menú: colapsado en móvil, horizontal en desktop -->
    <div class="collapse navbar-collapse" id="menu-principal">
      <ul class="navbar-nav ms-auto">
        <li class="nav-item"><a class="nav-link" href="#">Juegos</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Estudio</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Empleo</a></li>
        <li class="nav-item"><a class="nav-link" href="#">Contacto</a></li>
      </ul>
    </div>

  </div>
</nav>
```

**Qué hace cada clase clave:**

- `navbar-expand-lg` — el punto de ruptura. Por debajo de `992px` el menú se colapsa y aparece el botón. Por encima, el menú está en horizontal y el botón desaparece. Puedes cambiar el sufijo: `navbar-expand-md` (768px) o `navbar-expand-sm` (576px).
- `collapse navbar-collapse` — el contenedor del menú que Bootstrap oculta y muestra. El `id` tiene que coincidir exactamente con el `data-bs-target` del botón.
- `ms-auto` — empuja el menú hacia la derecha usando `margin-inline-start: auto`.
- `data-bs-toggle` y `data-bs-target` — atributos que Bootstrap lee para conectar el botón con el menú. Sin JS adicional por tu parte.

---

### Sin Bootstrap: CSS + JS puro

Cuando no usas un framework, el patrón es exactamente el mismo pero lo escribes tú. Es importante entenderlo porque esto es lo que Bootstrap hace por debajo.

```html
<nav>
  <a class="logo" href="#">PixelForge Studios</a>

  <button class="hamburger" id="toggle">☰</button>

  <ul class="menu" id="menu">
    <li><a href="#">Juegos</a></li>
    <li><a href="#">Estudio</a></li>
    <li><a href="#">Empleo</a></li>
    <li><a href="#">Contacto</a></li>
  </ul>
</nav>
```

```css
nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background: #0f0f0f;
}

/* Desktop: el botón hamburguesa no existe */
.hamburger {
  display: none;
  background: none;
  border: none;
  color: white;
  font-size: 1.8rem;
  cursor: pointer;
}

/* Desktop: el menú es una fila horizontal */
.menu {
  display: flex;
  gap: 2rem;
  list-style: none;
}

@media (max-width: 768px) {

  /* Móvil: aparece el botón */
  .hamburger {
    display: block;
  }

  /* Móvil: el menú está oculto por defecto */
  .menu {
    display: none;
    flex-direction: column;
    position: absolute;
    top: 64px;
    left: 0;
    width: 100%;
    background: #0f0f0f;
    padding: 1rem 2rem;
  }

  /* Cuando JS añade esta clase, el menú aparece */
  .menu.abierto {
    display: flex;
  }
}
```

```js
document.getElementById('toggle').addEventListener('click', () => {
  document.getElementById('menu').classList.toggle('abierto');
});
```

**Cómo funciona el toggle:** `classList.toggle('abierto')` añade la clase si no estaba, la quita si ya estaba. El CSS hace el resto: cuando `.menu` tiene la clase `.abierto`, pasa de `display: none` a `display: flex`. El JS solo cambia una clase — toda la lógica visual vive en el CSS.

---

## 2. Grid de cards responsive

### ¿Qué es CSS Grid y cuándo usarlo?

Flexbox trabaja en **una dimensión**: organiza elementos en una fila o en una columna. CSS Grid trabaja en **dos dimensiones**: controla filas y columnas al mismo tiempo. Para cuadrículas de cards, grid es la herramienta correcta porque defines el layout de toda la rejilla de una vez, no elemento a elemento.

`grid-template-columns` es la propiedad clave: define cuántas columnas tiene el grid y qué ancho tiene cada una.

---

### Solución con media queries (control total)

```css
.grid-juegos {
  display: grid;
  grid-template-columns: 1fr;           /* móvil: una columna */
  gap: 1.5rem;
}

@media (min-width: 600px) {
  .grid-juegos {
    grid-template-columns: repeat(2, 1fr);  /* tablet: dos columnas iguales */
  }
}

@media (min-width: 1024px) {
  .grid-juegos {
    grid-template-columns: repeat(3, 1fr);  /* desktop: tres columnas iguales */
  }
}
```

`repeat(3, 1fr)` es lo mismo que escribir `1fr 1fr 1fr`. La unidad `fr` (fracción) reparte el espacio disponible en partes iguales. Con esta aproximación tú decides exactamente en qué momento cambia el número de columnas.

---

### Solución con `auto-fit` + `minmax()` (sin media queries)

```css
.grid-juegos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}
```

Esta sola línea hace algo poderoso: el navegador calcula cuántas columnas caben, respetando que ninguna sea menor de `280px`. Si el contenedor tiene `900px`, caben 3 columnas. Si tiene `500px`, caben 1 (porque dos de `280px` más el gap no cabrían). El layout se adapta solo, sin una sola media query.

`minmax(280px, 1fr)` se lee: *"cada columna tiene como mínimo 280px y como máximo su fracción del espacio disponible"*.

**Cuándo usar cada aproximación:**
- `auto-fit` + `minmax()` es perfecto para grids simples donde no te importa el número exacto de columnas, solo que las cards no queden demasiado estrechas.
- Media queries explícitas son necesarias cuando entre breakpoints no solo cambia el número de columnas sino también el layout general: tamaño del gap, alineación, o cómo se comporta cada card individualmente.

---

## 3. Hero section: de apilado a lado a lado

### ¿Qué es una hero section y cuál es el problema?

Es el bloque principal de la página, lo primero que el usuario ve. Suele tener título, subtítulo, botón de acción e imagen. En móvil tiene sentido leerlo todo de arriba a abajo. En desktop, mostrar el texto y la imagen en paralelo aprovecha el espacio horizontal y da una apariencia más profesional.

El problema es que hay que cambiar la **dirección** del layout, no solo el tamaño de los elementos. Aquí entra `flex-direction`.

```css
/* BASE (móvil): todo apilado verticalmente */
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 2rem;
  padding: 4rem 1.5rem;
}

.hero img {
  width: 100%;
  max-width: 400px;
}

/* DESKTOP: texto e imagen en paralelo */
@media (min-width: 900px) {
  .hero {
    flex-direction: row;
    text-align: left;
    justify-content: space-between;
  }

  .hero img {
    width: 45%;
  }
}
```

**Por qué `max-width` en la imagen en móvil:** `width: 100%` hace que la imagen ocupe todo el ancho disponible. Sin `max-width`, en una tablet en vertical (donde todavía estamos en la vista `column`) la imagen podría quedar enorme. `max-width: 400px` actúa como techo.

**Por qué cambiar `text-align`:** en móvil el texto centrado tiene sentido porque la columna está centrada. En desktop, el texto queda a la izquierda junto a la imagen, y centrado se vería raro — hay que devolvérselo a `left`.

---

## 4. Tipografía fluida con `clamp()`

### El problema de los tamaños de fuente fijos

Si defines `font-size: 3rem` en un título, queda bien en desktop pero puede ser excesivo en un móvil de `320px`. La solución clásica es una media query que lo reduce en móvil. Funciona, pero crea un salto brusco: el tamaño pasa de golpe de un valor a otro.

`clamp()` resuelve esto de forma elegante: el tamaño crece o decrece de forma continua según el ancho del viewport, con un mínimo y un máximo que lo contienen.

### Sintaxis

```css
font-size: clamp(mínimo, valor-fluido, máximo);
```

El valor fluido suele ser en `vw` (viewport width): `5vw` significa el 5% del ancho de la pantalla.

```css
h1 {
  font-size: clamp(2rem, 5vw, 4rem);
}

p {
  font-size: clamp(1rem, 2vw, 1.25rem);
}
```

**Cómo funciona en la práctica:**

En pantalla de `320px` → `5vw = 16px = 1rem`. Como es menor que el mínimo (`2rem`), se aplica `2rem`.  
En pantalla de `800px` → `5vw = 40px = 2.5rem`. Dentro del rango, se aplica tal cual.  
En pantalla de `1400px` → `5vw = 70px = 4.375rem`. Supera el máximo (`4rem`), se aplica `4rem`.

Sin una sola media query, los textos son legibles en cualquier pantalla y escalan suavemente. `clamp()` funciona igual para `padding`, `margin`, `gap` o cualquier otra propiedad de tamaño.

---

## 5. Footer en columnas

### Grid vs Flexbox para layouts de página

Para el footer — y para layouts de página en general — grid suele ser mejor opción que flexbox. La razón es el **control bidimensional**: defines exactamente cuántas columnas hay y qué proporción ocupa cada una, sin depender de cuánto contenido haya en cada bloque.

`grid-template-columns: 2fr 1fr 1fr` significa: tres columnas donde la primera es el doble de ancha que cada una de las otras dos. Es perfecta para un footer donde el bloque de logo/descripción necesita más espacio que las listas de links.

```css
/* BASE (móvil): todo apilado */
.footer-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2rem;
  padding: 3rem 1.5rem;
}

/* DESKTOP: tres columnas con proporciones definidas */
@media (min-width: 768px) {
  .footer-grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
}
```

**Comparación con flexbox en este caso:** si usaras `display: flex` en el footer sin anchos explícitos, cada columna ajustaría su ancho al contenido. Si el bloque de descripción tiene mucho texto, se haría enorme; si los links son cortos, las columnas quedarían desequilibradas. Con grid, las proporciones son las que tú defines, siempre.