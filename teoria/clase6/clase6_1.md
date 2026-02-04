# display block y display inline, margin, padding, border

## Display

### Ejemplo básico de display: block

```html
<div class="caja">Caja 1</div>
<div class="caja">Caja 2</div>
<p>Este es un párrafo normal.</p>

```

```css
.caja {
  display: block;/*es redundante*/
  background-color: lightblue;
  border: 1px solid blue;
}

```

**Explicación paso a paso: **
1. Cada .caja es un bloque: se coloca una debajo de la otra.

2. Ocupan todo el ancho disponible del contenedor (por defecto, el body).

3. Aunque el texto "Caja 1" sea corto, el fondo azul se extiende de izquierda a derecha

## Ejemplo básico de display: inline

```html
<p>
  Texto antes
  <span class="resaltado">palabra resaltada</span>
  y texto después.
</p>
```

```css
.resaltado {
  display: inline;/* Es el valor por defecto de span */
  background-color: yellow;
  border: 1px solid orange;
}

```

**Explicación paso a paso:**
1. El span no rompe la línea: la frase se lee seguida.

2. El fondo amarillo y el borde naranja solo rodean el texto "palabra resaltada".

3. Si intentas poner:

```css
.resaltado {
  width: 300px;
  height: 100px;
}
```
verás que no se comporta como un bloque: el tamaño no se aplica como esperarías.

## Margin, padding y border en un elemento block

Veamos ejemplos con un div: 

```html
<div class="caja-ejemplo">Contenido de la caja</div>

```

```css
.caja-ejemplo {
  display: block;
  background-color: lightgreen;
}

```

Ahora vamos a ir añadiendo propiedades una a una.

### 1. Añadiendo border

```css
.caja-ejemplo {
  display: block;
  background-color: lightgreen;
  border: 2px solid green;
}

```

**Paso a paso:**

1. border dibuja un borde alrededor del contenido y del padding (si lo hubiera).

2. Aquí el borde es de 2px, línea continua (solid) y de color verde.

### 2. Añadiendo padding

```css
.caja-ejemplo {
  display: block;
  background-color: lightgreen;
  border: 2px solid green;
  padding: 20px;
}
```

**Paso a paso:**

1. padding es el espacio interno entre el contenido y el borde.

2. Con padding: 20px;:

- El texto "Contenido de la caja" se separa 20px del borde por todos los lados.

- La caja se ve más "espaciada" por dentro.

Variantes: 

```css
.caja-ejemplo {
  padding-top: 10px;
  padding-right: 20px;
  padding-bottom: 30px;
  padding-left: 40px;
}

```

Así se ve que cada lado se puede controlar por separado.

### 3. Añadiendo margin

```css
.caja-ejemplo {
  display: block;
  background-color: lightgreen;
  border: 2px solid green;
  padding: 20px;
  margin: 30px;
}

```

**Paso a paso:**

1. margin es el espacio externo, fuera del borde.

2. Con margin: 30px;:

- La caja se separa 30px de otros elementos (arriba, abajo, izquierda, derecha).

- Es como el "espacio alrededor" de la caja.

También se puede separar por lados:

```css
.caja-ejemplo {
  margin-top: 50px;
  margin-bottom: 10px;
}
```

## Margin, padding y border en un elemento inline

Aquí es donde se ve la diferencia interesante: 

```html
<p>
  Texto antes
  <span class="etiqueta">Etiqueta</span>
  y texto después.
</p>

```


```css
.etiqueta {
  display: inline;
  background-color: lightcoral;
  border: 2px solid red;
  padding: 5px;
  margin: 20px;
}

```

**Qué pasa realmente:**
1. border: se ve alrededor del texto “Etiqueta”.

2. padding:

- Se nota a izquierda y derecha (el texto se separa del borde).

- Arriba y abajo también existe, pero no “empuja” la línea hacia arriba/abajo de forma tan clara como en un bloque.

3. margin:

- margin-left y margin-right pueden crear espacio horizontal entre la palabra y el texto de alrededor.

- margin-top y margin-bottom casi no afectan al flujo del texto (no empujan otras líneas como lo haría un bloque).

- Para que el comportamiento sea más "intuitivo", puedes cambiar a inline-block.

## Comparación: inline vs inline-block

```css
.etiqueta-inline {
  display: inline;
  background-color: lightcoral;
  padding: 10px;
  border: 2px solid red;
}

.etiqueta-inline-block {
  display: inline-block;
  background-color: lightcoral;
  padding: 10px;
  border: 2px solid red;
  width: 150px;
  height: 80px;
}

```

**Explicación:**
1. inline:

- No respeta width y height.

- Se adapta al contenido.

2. inline-block:

- Se mantiene "en línea" con el texto, pero sí respeta width, height, margin, padding y border como un bloque.

## Ejercicio

1. Crea tres divs block una debajo de otra con:

- Fondo distinto.

- margin-bottom de 20px.

- padding de 15px.

- Un border diferente en cada una (color o grosor).

2. Crear una frase con varias palabras envueltas en span:

- Primera palabra: display: inline;

- Segunda: display: inline-block;

- Tercera: display: block;

Juega con margin, padding y border y describe qué cambia en cada caso y por qué.