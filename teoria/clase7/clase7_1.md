# float

## float: qué es y cómo funciona

float desplaza un elemento hacia un lado (izquierda o derecha) y lo saca parcialmente del flujo normal, permitiendo que el contenido siguiente fluya alrededor de él.

**Qué hace exactamente:**

- El elemento flotado se mueve hacia el borde indicado (left o right).

- El resto del contenido (texto, imágenes, elementos inline) se ajusta alrededor.

- El elemento flotado sigue ocupando espacio vertical, pero ya no empuja a los elementos siguientes como un bloque normal.

### Ejemplo: Descarga una foto "foto.jpg"

```html
<img src="foto.jpg">
<p>
  Este texto rodeará la imagen porque la imagen está flotando a la izquierda.
  El párrafo se adapta al hueco disponible.
</p>

```

```css
    img{
        float:left; 
        width:150px; 
        margin:10px;
    }
```

### Problema clásico: el colapso del contenedor

Un contenedor que solo tiene elementos flotados parece tener altura cero, porque los floats no “empujan” su contenedor.

```html
    <div class="caja">
        <div class="item"></div>
        <p> Este es un texto de ejemplo que rodea al elemento flotado. Verás cómo el texto se adapta al espacio. </p>
    </div>
```

```css
.caja {
    border: 1px solid blue;
}

.item {
    float: left;
    width: 100px;
    height: 100px;
    background: red;
}

```
La .caja no tendrá altura visible.

Aquí .item se va a la izquierda y el párrafo se coloca a su derecha y debajo, rodeándolo.

Visualmente verás el cuadrado rojo, pero el borde azul de .caja se "aplastará" alrededor de la parte superior, como si no hubiera contenido con altura.

### Solución: limpiar el float (clear)

**Qué es clear y para qué sirve:**

clear se aplica a un elemento para decirle:

- "No te coloques al lado de elementos flotados en este lado; colócate después de ello".

**Valores típicos:**

- clear: left; → no permite elementos flotados a la izquierda.

- clear: right; → no permite elementos flotados a la derecha.

- clear: both; → no permite flotados ni a izquierda ni a derecha.

### Ejemplo: 

```html
    <div class="caja"> 
        <div class="item"></div> 
        <p class="despues"> Este párrafo se colocará debajo del elemento flotado, no a su lado. </p> 
    </div>
```

```css
.caja {
  border: 2px solid blue;
}

.item {
  float: left;
  width: 100px;
  height: 100px;
  background: red;
}

.despues {
  clear: both; /* se baja por debajo de cualquier float */
}

```

Aquí .despues se coloca debajo del elemento flotado, no rodeándolo.

### El patrón clásico: .clearfix

El truco de .clearfix se usa para que el contenedor "abrace" a los elementos flotados y recupere su altura.

**La idea:**

Añadimos un pseudo-elemento ::after al contenedor, que se coloca después de los flotados y tiene clear: both;.

Ese pseudo-elemento "fuerza" al contenedor a tener altura.

### Cuándo se usa hoy
- Para que el texto rodee imágenes (uso clásico).

- Para entender layouts antiguos.

- No se usa para maquetar layouts modernos (Flexbox y Grid lo sustituyen).