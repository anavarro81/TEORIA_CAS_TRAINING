# React DevTools

React DevTools es una extensión de Chrome que añade dos paneles nuevos a las DevTools: **Components** y Profiler. En este curso usaremos solo Components.

Instálala desde la Chrome Web Store buscando "React Developer Tools". Una vez instalada, el icono de React en la barra del navegador se iluminará en azul cuando la página que visites esté hecha con React.

![react-devtools](../../assets/clase33/react_devtools.png)

---

### Componente de ejemplo

Usaremos este componente a lo largo de la sección. Tiene tres estados distintos — un número, un objeto y un booleano — y un `useEffect` para ver cuándo se dispara:

```jsx
import { useState, useEffect } from "react";

function TarjetaUsuario({ nombre, rol }) {
  return (
    <div className="tarjeta">
      <h2>{nombre}</h2>
      <p>{rol}</p>
    </div>
  );
}

function App() {
  const [contador, setContador] = useState(0);
  const [usuario, setUsuario] = useState({ nombre: "Ana", rol: "admin" });
  const [activo, setActivo] = useState(true);

  useEffect(() => {
    console.log("El contador cambió:", contador);
  }, [contador]);

  return (
    <div>
      <TarjetaUsuario nombre={usuario.nombre} rol={usuario.rol} />

      <p>Contador: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Sumar</button>
      <button onClick={() => setContador(contador - 1)}>Restar</button>

      <p>Estado: {activo ? "Activo" : "Inactivo"}</p>
      <button onClick={() => setActivo(!activo)}>Toggle</button>
    </div>
  );
}

export default App;
```

---

### El panel Components

Muestra el árbol de componentes de tu aplicación, igual que el panel Elements muestra el árbol del DOM, pero a nivel de React. Verás tus componentes con sus nombres reales, no `<div>` y `<span>`.

Con el componente de ejemplo:

```
▾ App
    ▾ TarjetaUsuario
        nombre: "Ana"
        rol: "admin"
```

![react-devtools-tree](../../assets/clase33/react-devtools-tree.png)

---

### Inspeccionar props y estado

Al hacer click sobre cualquier componente en el árbol, el panel derecho muestra:

- **Props** — los valores que recibe desde su componente padre
- **State** (hooks) — el estado interno, con todos sus `useState`

En `App` verás los tres estados en tiempo real:

```
hooks
  State: 0          ← contador
  State: {nombre: "Ana", rol: "admin"}  ← usuario
  State: true        ← activo
```

Cada vez que pulses un botón, el valor se actualiza en el panel al instante.

![react-devtools-state](../../assets/clase33/react-devtools-state.png)

---

### Editar el estado en vivo

Puedes hacer **doble click sobre cualquier valor** en el panel y editarlo directamente. Cambia `contador` a `100` o `activo` a `false` sin tocar el código — el componente se re-renderiza inmediatamente.

Esto es especialmente útil para probar estados difíciles de reproducir manualmente.

![react-devtools-edit](../../assets/clase33/react-devtools-edit.png)

---

### Localizar qué componente renderiza qué

El icono de cursor en la barra superior del panel (igual que en Elements) activa el modo de selección: haz click sobre cualquier elemento de la página y React DevTools saltará directamente al componente que lo renderiza.

Muy útil cuando tienes muchos componentes anidados y no sabes cuál es el responsable de algo.

---

### El `useEffect` en la consola

El componente de ejemplo tiene un `useEffect` que imprime en consola cada vez que cambia el contador. Mientras usas el panel Components puedes tener la consola abierta a la vez — verás cómo cada cambio de estado que produces desde el panel dispara o no el efecto, lo que ayuda a entender cuándo se ejecuta.