# Depuración en Chrome 2

## Consola
La consola no es solo un lugar donde escribir expresiones y ver resultados. Es una herramienta de comunicación entre tu código y tú mientras se ejecuta. Veamos sus métodos más útiles.

---

### Los niveles de log

No todos los mensajes son iguales. La consola distingue tres niveles de importancia:

```js
console.log("Todo va bien, esto es informativo");
console.warn("Ojo, esto puede ser un problema");
console.error("Algo ha salido mal");
```

En Chrome cada uno tiene un color y un icono diferente, y puedes **filtrarlos** con el selector que hay en la barra superior de la consola (`Default levels`, `Warnings`, `Errors`...). Muy útil cuando tu consola está llena de mensajes y solo quieres ver los errores.

![console-levels](../../assets/clase32/console-levels.PNG)

---

### `console.table()` — para arrays y objetos

Cuando tienes un array de objetos, `console.log` te muestra algo difícil de leer. `console.table` lo convierte en una tabla:

```js
const usuarios = [
    {nombre: "Rita", edad: "45"}, 
    {nombre: "Pedro", edad: 13}, 
    {nombre: "Roberto", edad: 34}
];
console.table(usuarios);
```
![console-table](../../assets/clase32/console-table.PNG)

Chrome renderiza esto como una tabla con columnas, mucho más legible que un array colapsado. Incluso puedes pasar un segundo argumento para mostrar solo ciertas columnas:

```js
console.table(usuarios, ["nombre", "rol"]);
```

![console-table2](../../assets/clase32/console-table_2.PNG)

---

### `console.group()` — agrupar mensajes relacionados

Cuando tienes muchos logs que pertenecen a un mismo proceso, puedes agruparlos para que se puedan colapsar:

```js
console.group("Procesando usuario");
  console.log("Nombre:", usuarios[0].nombre);
  console.log("Email:", usuario[0].edad);
  console.warn("No se ha almacenado el email");
console.groupEnd();
```

Aparece como un bloque plegable en la consola. `console.groupCollapsed()` hace lo mismo pero empieza colapsado.

![console-group](../../assets/clase32/console-group.PNG)

---

### `console.time()` — medir cuánto tarda algo

Útil para detectar cuellos de botella:

```js
console.time("carga de datos");

// ...aquí va el código que quieres medir

console.timeEnd("carga de datos");
// → carga de datos: 12.34 ms
```

La etiqueta entre comillas es el identificador: `time()` arranca el cronómetro y `timeEnd()` lo para e imprime el resultado. Puedes tener varios corriendo a la vez con etiquetas distintas.

![console-time](../../assets/clase32/console-time.PNG)

---

### `console.assert()` — debug condicional

Solo imprime algo si una condición es falsa. Piensa en él como una alerta silenciosa:

```js
const edad = 15;
console.assert(edad >= 18, "El usuario es menor de edad:", edad);
// → Assertion failed: El usuario es menor de edad: 15
```

Si la condición se cumple, no imprime nada. Muy útil para verificar suposiciones sin llenar la consola de logs innecesarios.

![console-assert](../../assets/clase32/console-assert.PNG)


---

### Un truco muy usado: etiquetar variables

Cuando logeas varias variables seguidas, es fácil perder cuál es cuál. Dos formas de evitarlo:

```js
// Opción 1: usar un objeto literal (la clave se muestra como etiqueta)
const x = 42;
const nombre = "Ana";
console.log({ x, nombre });
// → { x: 42, nombre: "Ana" }

// Opción 2: añadir estilos CSS al mensaje
console.log("%c¡Error crítico!", "color: red; font-size: 20px; font-weight: bold");
```
%c Indica que queremos aplicar estilos CSS al texto que sigue
---

### Buenas prácticas

- **Limpia los `console.log` antes de hacer commit.** Son para ti mientras desarrollas, no para producción. Extensiones como ESLint pueden avisarte si se te olvida.
- **Usa `console.error` para errores reales**, no `console.log("ERROR: ...")`. Así aparecen en rojo y son filtrables.
- **`console.table` y `console.group` son tus aliados** cuando trabajas con datos que vienen de una API.

---

## El panel Elements

El panel Elements te permite inspeccionar y modificar el HTML y el CSS de cualquier página en tiempo real. Es la herramienta principal para depurar problemas visuales y de estructura.

---

### Inspeccionar un elemento

La forma más rápida de llegar a un elemento concreto es hacer **click derecho sobre él en la página → Inspeccionar**. El panel Elements se abrirá directamente sobre ese nodo en el árbol del DOM.

También puedes usar el **icono de cursor** en la esquina superior izquierda de las DevTools (o `Ctrl+Shift+C` / `Cmd+Shift+C`) para activar el modo de selección: mueve el ratón por la página y Chrome irá resaltando los elementos mientras navegas hasta el que quieras.

![elements-inspect](../../assets/clase32/elements-inspect.PNG)


![elements-inspect2](../../assets/clase32/elements-inspect_2.PNG)

---

### Editar HTML en vivo

Dentro del árbol del DOM puedes modificar cualquier cosa directamente:

- **Doble click sobre un texto** para editarlo.
- **Doble click sobre un atributo** (como `class` o `src`) para cambiarlo.
- **Click derecho sobre un nodo → Edit as HTML** para editar el bloque completo.
- También puedes arrastrar nodos para reordenarlos.

```html
<!-- Por ejemplo, puedes cambiar esto directamente en el panel -->
<h1 class="titulo">Hola mundo</h1>

<!-- por esto, y verlo al instante en la página -->
<h1 class="titulo destacado">Hola mundo</h1>
```

> ⚠️ Todos estos cambios son **temporales**. Al recargar la página desaparecen. El panel Elements no modifica tus archivos, solo la representación en memoria del navegador.

---

### El panel Styles — ver y depurar CSS

Con un elemento seleccionado en el árbol, el panel **Styles** muestra todas las reglas CSS que se le están aplicando, ordenadas por especificidad.

Cosas que puedes hacer aquí:

- Ver de **qué archivo y qué línea** viene cada regla — hay un enlace clicable a la derecha de cada bloque.
- Las propiedades **tachadas** han sido sobreescritas por una regla de mayor especificidad. Esto es una de las causas más comunes de "mi CSS no funciona".
- **Desactivar una propiedad** desmarcando el checkbox a su izquierda, para comprobar qué efecto tiene.
- **Añadir una propiedad nueva** haciendo click en el espacio vacío dentro de cualquier bloque de reglas — útil para probar valores sin ir al editor.
- El bloque `element.style` en la parte superior es para añadir estilos inline directamente desde el panel.

![elements-styles](../../assets/clase27/elements-styles.PNG)

---

### El panel Computed — el valor final real

Mientras Styles muestra las reglas tal como las escribiste, el panel **Computed** muestra el valor final que el navegador ha calculado para cada propiedad después de aplicar herencias, variables CSS y unidades relativas.

Esto es especialmente útil cuando:

- Usas unidades relativas (`rem`, `em`, `%`) y quieres saber el valor en píxeles real.
- Tienes variables CSS (`--color-primary`) y quieres ver el color concreto que se está usando.
- No entiendes de dónde viene un valor heredado — cada propiedad tiene un desplegable que muestra qué regla la originó.

```css
/* Tú escribiste esto */
font-size: 1.2rem;

/* Computed te muestra que en este contexto equivale a */
font-size: 19.2px;
```

![elements-computed](../../assets/clase27/elements-computed.PNG)

---

## El panel Network

Cada vez que tu página hace una petición — cargar una imagen, un CSS, o llamar a una API — aparece en el panel **Network**. Es la herramienta esencial para depurar problemas con `fetch`.

Ábrelo con F12 → Network, y **recarga la página** para que empiece a capturar peticiones desde el principio.

---

### Un ejemplo con fetch

```js
fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json())
  .then(data => console.log(data))
  .catch(error => console.error("Error en la petición:", error));
```

Al ejecutar esto, aparecerá una nueva fila en el panel Network. Haz click sobre ella para ver:

- **Headers** — la URL, el método (`GET`, `POST`...), y el código de respuesta (`200`, `404`, `500`...).
- **Response** — los datos que ha devuelto la API, formateados como JSON.
- **Timing** — cuánto ha tardado cada fase de la petición.
---

### Lo más útil en el día a día

- **Filtra por `Fetch/XHR`** para ver solo las llamadas a APIs y no el resto de recursos.
- Si una petición sale en **rojo**, hay un error — el código de estado te dirá si es un problema tuyo (`404` recurso no encontrado) o del servidor (`500`).
- Activa **"Preserve log"** para que las peticiones no desaparezcan al navegar entre páginas.

> Cuando en React veas que tus datos no llegan, el panel Network es el primer sitio donde mirar: si la petición ni aparece, el problema está en tu código; si aparece en rojo, el problema está en la API o en la URL.

![network-panel](../../assets/clase27/network-panel.PNG)

---

## Errores en consola

Cuando algo falla, Chrome muestra el error en rojo en la consola. Aprender a leerlos bien te ahorra mucho tiempo de búsqueda.

---

### Los tipos de error más comunes

| Error | Cuándo aparece |
|---|---|
| `SyntaxError` | El código está mal escrito y JS ni siquiera puede ejecutarlo |
| `ReferenceError` | Intentas usar una variable que no existe |
| `TypeError` | Usas un valor de un tipo incorrecto (por ejemplo, llamar como función algo que no lo es) |

```js
console.log("hola"       // SyntaxError: falta el paréntesis de cierre

console.log(nombre)      // ReferenceError: nombre is not defined

null.toUpperCase()       // TypeError: Cannot read properties of null
```

El `TypeError` es el más frecuente cuando trabajas con datos de una API: llegan en un formato distinto al esperado y intentas operar sobre `null` o `undefined`.

---

### Cómo leer un stack trace

El stack trace es la lista de llamadas que llevaron al error. Se lee **de arriba a abajo**: la primera línea es el error, las siguientes son el camino que siguió el código hasta llegar a él.

```
Uncaught TypeError: Cannot read properties of undefined (reading 'nombre')
    at mostrarUsuario (app.js:12)
    at cargarDatos (app.js:7)
    at app.js:3
```

Esto te dice:
1. **Qué falló** — intentó leer la propiedad `nombre` de algo que era `undefined`
2. **Dónde** — en la función `mostrarUsuario`, línea 12 de `app.js`
3. **Por qué llegó ahí** — fue llamada desde `cargarDatos` (línea 7), que a su vez fue llamada en la línea 3

Cada línea del stack trace es un enlace clicable — Chrome te lleva directamente a esa línea del código.
---

### La palabra `Uncaught`

Cuando el error dice `Uncaught`, significa que nadie lo ha gestionado con un `try/catch`. El script se detiene en ese punto. Si ves un error sin `Uncaught`, es que fue capturado pero aun así se registró en consola.

---

### Consejo práctico

Ante un error rojo en consola, el flujo es siempre el mismo:

1. Lee el tipo de error y el mensaje — te dice **qué** pasó.
2. Mira la primera línea del stack trace — te dice **dónde**.
3. Haz click en el enlace — Chrome te lleva al código exacto.

No busques en Google el error completo antes de hacer esto. El 80% de las veces la solución está en esos tres pasos.