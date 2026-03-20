# 🕹️ Ejercicio CSS: El Artículo Retro

> **Importante:**· **4 niveles** · Solo editas `style.css` · El HTML no se toca

Vas a transformar un artículo de videojuegos retro de texto plano sin estilo a una página con tipografía, layout, posicionamiento y efectos interactivos, **nivel a nivel**. Cada nivel introduce un grupo de propiedades CSS nuevas.

---

## 🎯 Objetivo final

Esto es lo que tiene que quedar al terminar:

![Objetivo final](../../assets/clase16/04-objetivo-final.svg)

---

## 📂 Ficheros

```
ejercicio-css-retro/
├── index.html      ← no lo toques
├── style.css       ← aquí trabajas tú
├── solucion.css    ← solo cuando acabes
└── img/            ← imágenes del enunciado
```

Abre `index.html` en el navegador y `style.css` en tu editor. Recarga el navegador después de cada cambio.

---

## Punto de partida

Sin CSS, el navegador muestra algo así:

![Sin CSS](../../assets/clase16/00-sin-css.svg)

Todo el contenido existe en el HTML — fuentes del sistema, sin layout, sin colores, sin estructura visual. Tu trabajo es transformarlo.

---

## Nivel 1 — El texto tiene que respirar

> ⏱️ ~25 minutos · Propiedades de texto

Antes de pensar en cajas ni colores, el texto tiene que ser **legible y con personalidad**. En este nivel solo tocas propiedades de texto. El navegador sigue mostrando el artículo a ancho completo, pero las fuentes, tamaños y colores ya empiezan a contar una historia.

### Propiedades que necesitas

`font-family` · `font-size` · `color` · `line-height` · `font-style` · `font-weight` · `text-transform` · `letter-spacing` · `text-decoration`

### Lo que tienes que conseguir

| Antes | Nivel 1 |
|-------|---------|
| ![Sin CSS](../../assets/clase16/00-sin-css.svg) | ![Nivel 1](../../assets/clase16/01-nivel1.svg) |

### Checklist

- [ ] `body` usa `font-family: Georgia, serif`
- [ ] `.titulo` es grande (~28px), en **azul oscuro** `#1a1a2e`, `line-height: 1.3`
- [ ] `.subtitulo` en **rojo** `#e94560`, `text-transform: uppercase`, `letter-spacing` generoso, tamaño pequeño (~11px)
- [ ] `.intro` tiene un `font-size` cómodo (~16px) y `line-height: 1.8`
- [ ] `.cita` está en `font-style: italic` y en gris `#5f5e5a`
- [ ] `.lista li` usa `font-family: Arial, sans-serif` y `line-height: 2`
- [ ] `.autor-info p` en Arial, más pequeño que el cuerpo
- [ ] `.enlace` en rojo `#e94560` sin subrayado (`text-decoration: none`)

---

## Nivel 2 — Dales forma y espacio

> ⏱️ · Modelo de caja

El texto ya tiene personalidad pero flota en el vacío. Ahora el artículo necesita **existir como objeto visual**: un contenedor blanco centrado en un fondo gris, con imagen, con avatar y con espacio interior.

### Propiedades que necesitas

`background` · `padding` · `margin` · `border-radius` · `border` · `width` · `max-width` · `display` · `flex` · `gap` · `overflow` · `list-style`

### Lo que tienes que conseguir

| Nivel 1 | Nivel 2 |
|---------|---------|
| ![Nivel 1](./img/01-nivel1.svg) | ![Nivel 2](./img/02-nivel2.svg) |

### Checklist

- [ ] `body` tiene `background: #f4f4f0` y `padding: 40px 16px`
- [ ] `.articulo` tiene fondo blanco, `max-width: 680px`, `margin: 0 auto`, `border-radius: 12px` y `overflow: hidden`
- [ ] `.imagen` es `display: block` y `width: 100%` (sin espacio raro debajo)
- [ ] `.cuerpo` tiene `padding: 32px 40px 40px`
- [ ] `.autor` usa `display: flex`, `align-items: center` y `gap: 12px`
- [ ] `.avatar` es un círculo (`border-radius: 50%`) con fondo `#1a1a2e` y texto blanco
- [ ] `.cita` tiene `border-left: 3px solid #e94560` y `padding: 6px 20px`
- [ ] `.lista` tiene `list-style: none` y `padding: 0`

> 💡 **Truco de la imagen:** los `<img>` son inline por defecto, lo que deja un pequeño hueco en la parte inferior. `display: block` lo elimina.

---

## Nivel 3 — El badge flota sobre la imagen

> · Posicionamiento

La etiqueta `.categoria` ("Retro Gaming") está ahora dentro del flujo normal del HTML, justo debajo de la imagen. El reto es **sacarla del flujo y pegarla encima de la foto**, en la esquina inferior izquierda, como hacen todos los blogs y periódicos digitales.

### Propiedades que necesitas

`position: relative` · `position: absolute` · `top` · `right` · `bottom` · `left`

### Lo que tienes que conseguir

| Nivel 2 | Nivel 3 |
|---------|---------|
| ![Nivel 2](./img/02-nivel2.svg) | ![Nivel 3](./img/03-nivel3.svg) |

### Checklist

- [ ] `.cabecera` tiene `position: relative` (se convierte en el punto de referencia)
- [ ] `.categoria` tiene `position: absolute`, `bottom: 14px` y `left: 14px`
- [ ] `.categoria` tiene aspecto de píldora: `background: #e94560`, `color: white`, `border-radius: 14px`, `padding: 5px 12px`
- [ ] `.categoria` es `font-family: Arial`, `font-size: 11px`, `text-transform: uppercase`, `letter-spacing: 1px`

> ⚠️ **El error más común:** poner `position: absolute` en `.categoria` sin poner `position: relative` en `.cabecera`. Sin el `relative`, el badge se posiciona respecto al `body` entero y se escapa. Pruébalo a propósito para verlo.

---

## Nivel 4 — La magia invisible

> · Pseudoclases y pseudoelementos

El último nivel **no añade ningún elemento al HTML**, pero el resultado parece que sí. Los pseudoelementos crean contenido decorativo con CSS puro, y las pseudoclases añaden comportamiento al hover.

### Selectores que necesitas

`::first-letter` · `::before` · `:first-child` · `:hover`

### Lo que tienes que conseguir

| Nivel 3 | Nivel 4 (objetivo final) |
|---------|--------------------------|
| ![Nivel 3](./img/03-nivel3.svg) | ![Objetivo final](./img/04-objetivo-final.svg) |

### Checklist

- [ ] `.intro::first-letter` crea una letra capital grande (~62px) en rojo, con `float: left`
- [ ] `.cita::before` añade una comilla decorativa gigante (`content: '\201C'`) en rojo y muy transparente (`opacity: 0.15`)
- [ ] `.lista li::before` añade un triángulo (`content: '▶'`) en rojo antes de cada juego
- [ ] `.lista li:first-child` destaca el primer juego en negrita y azul oscuro
- [ ] `.lista li:hover` cambia el color a rojo y desplaza el elemento con `transform: translateX(5px)`
- [ ] `.lista li` tiene `transition: color 0.2s, transform 0.2s` para que sea suave
- [ ] `.enlace:hover` añade un fondo `#fff0f2` al pasar el ratón

> 💡 **Regla de oro de los pseudoelementos:** `::before` y `::after` no existen en el DOM hasta que tienen la propiedad `content`. Aunque esté vacía (`content: ""`), si no está, el pseudoelemento no se renderiza.

---

## ✅ Autoevaluación final

Cuando creas que has terminado, comprueba estas cosas en el navegador:

1. ¿La página tiene fondo gris y el artículo es un rectángulo blanco centrado?
2. ¿La imagen ocupa todo el ancho de la tarjeta sin espacios raros?
3. ¿El badge "Retro Gaming" está sobre la imagen, no debajo?
4. ¿El primer párrafo tiene una letra capital grande en rojo?
5. ¿Al pasar el ratón sobre los juegos se mueven hacia la derecha suavemente?
6. ¿Al pasar el ratón sobre el enlace aparece un fondo rosado?

---

<details>
<summary>🔑 Ver una solución completa (no abrir hasta intentarlo)</summary>

```css
/* ================================================
   SOLUCIÓN COMPLETA — EL ARTÍCULO RETRO
   ================================================ */

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}


/* ── NIVEL 1: TEXTO ─────────────────────────────*/

body {
  font-family: Georgia, 'Times New Roman', serif;
  color: #2c2c2a;
}

.titulo {
  font-size: 28px;
  color: #1a1a2e;
  line-height: 1.3;
}

.subtitulo {
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 3px;
  color: #e94560;
}

.intro {
  font-size: 16px;
  line-height: 1.8;
}

.cita {
  font-style: italic;
  font-size: 17px;
  line-height: 1.7;
  color: #5f5e5a;
}

.lista li {
  font-size: 15px;
  line-height: 2;
  font-family: Arial, sans-serif;
}

.autor-info p {
  font-family: Arial, sans-serif;
  font-size: 13px;
}

.enlace {
  color: #e94560;
  text-decoration: none;
}


/* ── NIVEL 2: MODELO DE CAJA ────────────────────*/

body {
  background: #f4f4f0;
  min-height: 100vh;
  padding: 40px 16px;
}

.articulo {
  background: white;
  max-width: 680px;
  margin: 0 auto;
  border-radius: 12px;
  overflow: hidden;
}

.imagen {
  display: block;
  width: 100%;
}

.cuerpo {
  padding: 32px 40px 40px;
}

.titulo {
  margin-bottom: 20px;
}

.autor {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #1a1a2e;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: Arial, sans-serif;
  font-weight: bold;
  font-size: 16px;
  flex-shrink: 0;
}

.autor-info p:first-child {
  font-weight: bold;
  color: #1a1a2e;
}

.autor-info p:last-child {
  color: #888780;
}

.intro {
  margin-bottom: 20px;
}

.cita {
  border-left: 3px solid #e94560;
  padding: 6px 20px;
  margin: 24px 0;
}

.subtitulo {
  margin: 28px 0 12px;
}

.lista {
  list-style: none;
  padding: 0;
  margin-bottom: 20px;
}

.enlace {
  border-bottom: 1px solid currentColor;
}


/* ── NIVEL 3: POSICIONAMIENTO ───────────────────*/

.cabecera {
  position: relative;
}

.categoria {
  position: absolute;
  bottom: 14px;
  left: 14px;
  background: #e94560;
  color: white;
  font-family: Arial, sans-serif;
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 5px 12px;
  border-radius: 14px;
}


/* ── NIVEL 4: PSEUDOCLASES Y PSEUDOELEMENTOS ────*/

/* Drop cap en el primer párrafo */
.intro::first-letter {
  font-size: 62px;
  font-weight: bold;
  color: #e94560;
  float: left;
  line-height: 0.85;
  margin-right: 8px;
  margin-top: 6px;
}

/* Comilla decorativa en la cita */
.cita::before {
  content: '\201C';
  display: block;
  font-size: 80px;
  color: #e94560;
  opacity: 0.15;
  line-height: 0.6;
  margin-bottom: 8px;
}

/* Triángulo delante de cada juego */
.lista li::before {
  content: '▶';
  color: #e94560;
  font-size: 9px;
  margin-right: 10px;
}

/* Primer juego destacado */
.lista li:first-child {
  font-weight: bold;
  color: #1a1a2e;
}

/* Hover en la lista */
.lista li {
  transition: color 0.2s, transform 0.2s;
}

.lista li:hover {
  color: #e94560;
  transform: translateX(5px);
}

/* Hover en el enlace */
.enlace:hover {
  background: #fff0f2;
}
```

</details>
