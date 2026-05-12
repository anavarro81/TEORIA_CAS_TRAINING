# El debugger de VS Code conectado a Chrome

En lugar de poner breakpoints en el panel Sources de Chrome, puedes marcarlos directamente en tu editor y que la ejecución se detenga ahí. Tu código y tu debugger en el mismo sitio.

---

## Configuración inicial — el `launch.json`

VS Code necesita saber cómo lanzar el debugger. La primera vez hay que crear un archivo de configuración:

1. Ve al panel **Run and Debug** (`Ctrl+Shift+D` / `Cmd+Shift+D`)
2. Haz click en **"create a launch.json file"**
3. Selecciona **Chrome** como entorno

## Con Vite (proyectos React)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Debug React con Vite",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

Dos diferencias importantes respecto a Live Server:

- **Vite tiene que estar corriendo antes de pulsar F5** (`npm run dev`). VS Code no arranca el servidor solo.
- El `webRoot` apunta a `src` — así los breakpoints se alinean correctamente con tu código fuente.

![vscode-launch](../../assets/clase33/vscode-launch.png)

---

### Poner un breakpoint

Haz click en el **margen izquierdo** del editor, a la izquierda del número de línea. Aparece un punto rojo — ese es tu breakpoint.

---

### Lanzar el debugger

Pulsa **F5** (o el botón ▶ verde en el panel Run and Debug). VS Code abre Chrome y cuando la ejecución llega a tu breakpoint, se detiene — pero el foco vuelve a VS Code, donde puedes ver las variables, el call stack y avanzar paso a paso exactamente igual que en Chrome.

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