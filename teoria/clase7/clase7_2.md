# z-index
z-index controla el orden de apilamiento (stacking order) de los elementos cuando se superponen.
En otras palabras: decide qué elemento va “encima” de cuál.

Pero —y aquí está el punto que muchos pasan por alto— solo funciona en elementos posicionados:

- position: relative

- position: absolute

- position: fixed

- position: sticky

Si un elemento es **position: static** (el valor por defecto), z-index no tendrá efecto.

## Reglas clave que deben entender

### Regla 1: Sin posición, sin z-index

```css
div { z-index: 999; /* No hace nada si el div es static */ }
```

### Regla 2: Un elemento con z-index crea un stacking context

Esto es crucial:
Cuando un elemento tiene position + z-index (o ciertas propiedades como opacity < 1, transform, filter, etc.), crea su propio contexto de apilamiento.

Dentro de ese contexto, los hijos no pueden sobrepasar a elementos de otros contextos, aunque tengan un z-index más alto.

### Ejemplo básico: dos cajas superpuestas

```html
<div class="caja caja1">Caja 1</div>
<div class="caja caja2">Caja 2</div>
```

```css
.caja {
  width: 200px;
  height: 200px;
  position: absolute;
}

.caja1 {
  background: lightblue;
  top: 20px;
  left: 20px;
  z-index: 1;
}

.caja2 {
  background: tomato;
  top: 60px;
  left: 60px;
  z-index: 2;
}

```

- Caja 2 aparece encima porque tiene mayor z-index.

### Ejemplo donde z-index NO funciona como esperas

```html
<div class="padre">
  <div class="hijo">Hijo</div>
</div>

<div class="caja">Caja</div>
```

```css
.padre {
  position: relative;
  z-index: 1; /* crea stacking context */
  background: lightgreen;
  width: 200px;
  height: 200px;
}

.hijo {
  position: absolute;
  z-index: 9999; /* enorme, pero atrapado en el contexto del padre */
  background: blue;
  width: 100px;
  height: 100px;
}

.caja {
  position: relative;
  z-index: 2; /* está fuera del stacking context del padre */
  background: red;
  width: 150px;
  height: 150px;
  top: -100px;
  left: 100px;
}

```

Aunque el hijo tiene z-index 9999, no puede superar a .caja porque está dentro del contexto creado por .padre.

Este ejemplo suele ser un “¡ah, ahora lo entiendo!” para los alumnos.