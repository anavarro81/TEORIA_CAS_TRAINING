# Posicionamiento

Decisión clave: ¿el elemento debe permanecer en el flujo del documento o salir de él para superponerse?

Los navegadores crean y posicionan de forma automática todas las cajas (modelo de cajas) de los elementos del HTML. CSS, por su parte, permite al diseñador, utilizando las propiedades que proporciona CSS alterar la posición de las cajas, realizar efectos avanzados y diseñar estructuras de páginas que de otra forma no serían posibles.

**Con CSS tenemos varias formas diferentes de posicionar una caja:**

1. Posicionamiento normal o estático (static): se trata del posicionamiento que utilizan los navegadores si no se indica lo contrario.

2. Posicionamiento relativo (relative): la caja se posiciona según el posicionamiento normal y después se desplaza respecto de su posición original.

3. Posicionamiento absoluto (absolute): la posición de una caja se establece respecto de su elemento contenedor y el resto de elementos de la página ignoran la nueva posición del elemento.

4. Posicionamiento fijo (fixed): variante del posicionamiento absoluto que convierte una caja en un elemento inamovible, de forma que su posición en la pantalla siempre es la misma independientemente del resto de elementos e independientemente de si el usuario sube o baja la página en la ventana del navegador.

5. Posicionamiento flotante (float): se trata del modelo más especial de posicionamiento, ya que desplaza las cajas todo lo posible hacia la izquierda o hacia la derecha de la línea en la que se encuentran.

6. Posicionamiento sticky: es una mezcla entre el posicionamiento relativo y el fijo. El elemento se comporta como relativo hasta que cruza un umbral especificado, en cuyo punto se comporta como fijo.

7. z-index: se trata de una propiedad que controla el orden de apilamiento de los elementos posicionados (excepto en static). Es útil cuando tienes elementos superpuestos.

**El posicionamiento de una caja se establece mediante la propiedad position:**

- static: corresponde al posicionamiento normal o estático. Si se utiliza este valor, se ignoran los valores de las propiedades top, right, bottom y left que se verán a continuación.

El elemento es posicionado de acuerdo al flujo normal del documento. Las propiedades top, right, bottom, left, and z-index no tienen efecto. Este es el valor por defecto.

## Esquema usando div

- static: valor por defecto; el div ocupa su lugar normal en el flujo. No responde a top/left. 

- relative: mantiene su hueco en el flujo; top/left desplazan solo la apariencia, no el espacio reservado. Útil para pequeños ajustes. 

- absolute: fuera del flujo; se posiciona respecto al ancestro más cercano que tenga position distinto de static (si no hay, respecto al body). Útil para overlays dentro de un contenedor. 

- fixed: fijo a la ventana; no se mueve al hacer scroll. Ideal para barras o botones persistentes. 

- float: permite que un div se desplace a la izquierda o derecha y que el contenido en línea fluya a su alrededor; no es lo mismo que position:absolute y tiene efectos sobre el flujo y el colapso de contenedores. 

- sticky: híbrido: se comporta como relative hasta que el scroll lo alcanza y entonces se queda fijo en la posición top indicada. Requiere espacio de scroll para notarse. 


## Ejemplo

```html
<!doctype html>
<html lang="es">
<head>
  <meta charset="utf-8">
  <title>Position - solo divs</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="example static">static (por defecto)</div>

  <div class="example relative-parent">
    <div class="example relative">relative</div>
  </div>

  <div class="example absolute-parent">
    <div class="example absolute">absolute</div>
  </div>

  <div class="example fixed">fixed</div>

  <div class="spacer">Scroll abajo para ver sticky</div>
  <div class="example sticky">sticky</div>
  <div class="spacer">Contenido para hacer scroll</div>
</body>
</html>

```

```css
/* Estilos comunes */
body { font-family: Arial, sans-serif; padding:20px; }
.example { background:#eef; border:1px solid #99c; padding:10px; margin:12px 0; width:200px; }

/* static: no hace falta declarar (valor por defecto) */

/* relative: mantiene su espacio en el flujo; top/left desplazan visualmente */
.relative-parent { height:120px; background:#f8f8f8; }
.relative { position: relative; top:20px; left:20px; background:#dfd; }

/* absolute: sale del flujo; se posiciona respecto al ancestro posicionado */
.absolute-parent { position: relative; height:120px; background:#f8f8f8; }
.absolute { position: absolute; top:10px; right:10px; background:#ffd; }

/* fixed: relativo a la ventana; permanece al hacer scroll */
.fixed { position: fixed; top:10px; right:10px; background:#fcc; }

/* sticky: actúa como relative hasta que el scroll lo fija; necesita top */
.spacer { height:600px; }
.sticky { position: sticky; top:0; background:#cfc; }

```


**Importante:** para que absolute funcione como esperas, pon position: relative en el contenedor; si no, el div se posicionará respecto al body. 

**Riesgo:** usar absolute/fixed para todo el layout rompe la adaptabilidad; usa estas propiedades solo para elementos puntuales.

[EJEMPLOS](https://developer.mozilla.org/es/docs/Web/CSS/Reference/Properties/position)

### Ejercicio

Realiza el HTML y el CSS para que la web se vea lo más parecido posible a esto (la exactitud de colores no es importante, en este ejercicio lo que queremos es posicionar): 

![img](../../assets/clase6/Ejercicio_posicionamiento.webp)

**AYUDA: Para poner el borde con la línea punteada se usa "dashed" y para poner texto en el centro se usa text-align: center;**
