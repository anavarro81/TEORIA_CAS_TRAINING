# Mobile First - Media Queries

---

## Viewport

El **viewport** es el área visible de la página en el navegador del usuario.

Antes de los smartphones, las webs se diseñaban para una pantalla fija de escritorio. Cuando llegaron los móviles, el navegador hacía zoom out para que cupiera toda la página — y todo quedaba diminuto.

La solución fue este meta tag, que toda página debería tener en el `<head>`:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
```

- **`width=device-width`** — el ancho de la página se adapta al ancho real del dispositivo.
- **`initial-scale=1.0`** — sin zoom inicial.

> ⚠️ Sin este meta tag, tus media queries no funcionarán en móvil.

---

## Media Queries

Las media queries permiten aplicar estilos CSS solo cuando se cumple una condición: ancho de pantalla, orientación, resolución...

```css
@media (min-width: 768px) {
  .menu {
    display: flex;
  }
}
```

### Tipos de medio

Después de `@media` podemos especificar a qué tipo de medio se aplica, aunque en la práctica casi siempre se omite (se asume `all`):

- **`screen`** — pantallas (ordenador, tablet, móvil).
- **`print`** — cuando se imprime la página.
- **`all`** — todos los medios. Es el valor por defecto.

### Condiciones más usadas

- **`min-width`** — los estilos se aplican cuando el viewport es _igual o mayor_ que ese valor.
- **`max-width`** — los estilos se aplican cuando el viewport es _igual o menor_ que ese valor.
- **`orientation: landscape`** — cuando el ancho es mayor que el alto (modo horizontal).

Se pueden combinar con `and`:

```css
@media screen and (min-width: 600px) and (max-width: 900px) {
  /* solo entre 600px y 900px */
}
```

### Breakpoints más comunes

| Breakpoint          | Dispositivo objetivo            |
| ------------------- | ------------------------------- |
| Sin media query     | Móvil (estilos base)            |
| `min-width: 600px`  | Móviles grandes / horizontal    |
| `min-width: 768px`  | Tablets                         |
| `min-width: 1024px` | Tablets horizontal / escritorio |
| `min-width: 1200px` | Escritorios anchos              |

> No son reglas fijas. Lo ideal es añadir breakpoints cuando el contenido lo necesite, no porque "eso es lo que hay que poner".

---

## Mobile First

![img](../../assets/clase19/mobile_vs_webD.png)

**Mobile first** significa escribir primero los estilos para móvil y luego ir añadiendo estilos para pantallas más grandes con `min-width`.

### ¿Por qué mobile first?

- El tráfico web es mayoritariamente móvil.
- Es más fácil _añadir_ complejidad visual que _quitarla_.
- El CSS resultante es más limpio y menos repetitivo.

### Desktop first vs Mobile first

```css
/* ❌ Desktop first: empiezas grande y "tapas" cosas */
.nav {
  display: flex; /* escritorio */
}
@media (max-width: 768px) {
  .nav {
    display: none; /* ocultamos en móvil */
  }
}

/* ✅ Mobile first: empiezas simple y vas añadiendo */
.nav {
  display: none; /* móvil: menú oculto */
}
@media (min-width: 768px) {
  .nav {
    display: flex; /* tablet/escritorio: aparece */
  }
}
```

La diferencia real está en el orden: con mobile first, cada media query _añade_, no deshace.

### Estructura típica mobile first

```css
/* Estilos base — móvil */
.card {
  width: 100%;
  font-size: 1rem;
}

/* Tablet */
@media (min-width: 768px) {
  .card {
    width: 48%;
    font-size: 1.1rem;
  }
}

/* Escritorio */
@media (min-width: 1024px) {
  .card {
    width: 30%;
    font-size: 1.2rem;
  }
}
```

---

## Ejercicio 1:

### Ejercicio

1. Debe tener **Logotipo** una imágen principal que se adapte según:
   - Para **Desktop** debe de estar arriba a la izquierda.
   - Para **Tablet** debe estar arriba centrada y ajustada.
   - Para **Movil** que la imagen se encoja a la mitad y centrada.

2. Crear un **Nav** que tenga 4 items, inicio, contacto, galería y perfil.
   - Para **Desktop** debe de estar arriba en todo el ancho de la web, debajo del logo.
   - Para **Tablet** debe de estar lateral en forma de columna a la derecha.
   - Para **Movil** que esté abajo y se adapte al ancho de la pantalla.

3. Crear un **Footer**
   - Para **Desktop** un Div que contenga el texto "CAS Training" centrado.
   - Para **Tablet** un Div que contenga el texto "CAS Training" centrado.
   - Para **Movil** que se oculte.

## Ejemplo: Revisar todo el CSS y "jugar con él"

[Ver ejemplo animado con media queries →](https://github.com/daviniadelarosa/queriesZombie)
