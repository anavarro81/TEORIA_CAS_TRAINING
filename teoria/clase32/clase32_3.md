# VS Code

## El panel Problems de VS Code

VS Code analiza tu código mientras escribes y muestra los errores y avisos en tiempo real, sin necesidad de ejecutar nada.

---

### Dónde está

Puedes abrirlo de tres formas:

- **Menú View → Problems**
- **`Ctrl+Shift+M`** (`Cmd+Shift+M` en Mac)
- Haciendo click en el **icono de la barra de estado inferior** — el que muestra el número de errores (✗) y warnings (⚠)

![problems-panel](../../assets/clase27/problems-panel.png)

---

### Errores y warnings

VS Code distingue dos niveles:

- **Error (rojo)** — algo que impedirá que el código funcione. El subrayado rojo aparece directamente en el editor sobre la línea afectada.
- **Warning (amarillo)** — algo sospechoso que no rompe el código pero probablemente es un problema. Variable declarada y no usada, por ejemplo.

```js
// Error — VS Code lo detecta solo
const saludo = "Hola"
console.log(saludo.toUppercase())  // ✗ toUppercase no existe, es toUpperCase

// Warning — requiere ESLint (lo veremos a continuación)
const nombre = "Ana"  // ⚠ 'nombre' is assigned a value but never used
```

![problems-errors](../../assets/clase32/problems-errors.png)

---

### Navegar entre errores con F8

Cuando tienes varios errores en distintos archivos no hace falta ir buscándolos uno a uno. Con **`F8`** saltas al siguiente error, y con **`Shift+F8`** al anterior. VS Code abre el archivo correspondiente y coloca el cursor exactamente en la línea problemática.

---

### Qué detecta VS Code solo y qué necesita ESLint

VS Code tiene inteligencia incorporada para JavaScript, pero tiene un límite:

| | VS Code solo | Con ESLint |
|---|---|---|
| Errores de sintaxis | ✅ | ✅ |
| Propiedades o métodos inexistentes | ✅ | ✅ |
| Variables no usadas | ❌ | ✅ |
| `console.log` olvidados | ❌ | ✅ |
| Reglas de estilo del equipo | ❌ | ✅ |

En la práctica: si el subrayado rojo aparece nada más escribir la línea, es VS Code. Si aparece un poco después o solo en ciertas condiciones, es ESLint. Lo veremos en el siguiente apartado.

--- 

# El debugger de VS Code conectado a Chrome

En lugar de poner breakpoints en el panel Sources de Chrome, puedes marcarlos directamente en tu editor y que la ejecución se detenga ahí. Tu código y tu debugger en el mismo sitio.

---

### Configuración inicial — el `launch.json`

VS Code necesita saber cómo lanzar el debugger. La primera vez hay que crear un archivo de configuración:

1. Ve al panel **Run and Debug** (`Ctrl+Shift+D` / `Cmd+Shift+D`)
2. Haz click en **"create a launch.json file"**
3. Selecciona **Chrome** como entorno

VS Code creará automáticamente `.vscode/launch.json` en tu proyecto. Para un proyecto front sencillo, el contenido mínimo es este:

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Abrir en Chrome",
      "file": "${workspaceFolder}/index.html"
    }
  ]
}
```

> Si usas un servidor local como Live Server, cambia `"file"` por `"url": "http://127.0.0.1:5500"` y añade `"webRoot": "${workspaceFolder}"`.

![vscode-launch](../../assets/clase32/vscode-launch.png)

---

### Poner un breakpoint

Haz click en el **margen izquierdo** del editor, a la izquierda del número de línea. Aparece un punto rojo — ese es tu breakpoint.

---

### Lanzar el debugger

Pulsa **F5** (o el botón ▶ verde en el panel Run and Debug). VS Code abre Chrome y cuando la ejecución llega a tu breakpoint, se detiene — pero el foco vuelve a VS Code, donde puedes ver las variables, el call stack y avanzar paso a paso exactamente igual que en Chrome.

![vscode-debug-active](../../assets/clase32/vscode-debug-active.png)

---

### Los controles — los mismos que en Chrome

La barra flotante que aparece al pausarse tiene los mismos controles que ya conoces de Chrome DevTools:

| Botón | Acción | Hotkey |
|---|---|---|
| ▶ | Continuar | F5 |
| ↷ | Step over | F10 |
| ↓ | Step into | F11 |
| ↑ | Step out | Shift+F11 |
| ⟳ | Reiniciar | Ctrl+Shift+F5 |
| ■ | Detener | Shift+F5 |

---

### Por qué es mejor que ir a Chrome

Cuando el error está en la línea 47 de `app.js`, en Chrome tienes que abrir Sources, encontrar el archivo y navegar hasta esa línea. Aquí ya estás en el archivo — marcas la línea y lanzas. Además el panel de variables de VS Code es más cómodo de leer que el Scope de Chrome cuando tienes objetos anidados.