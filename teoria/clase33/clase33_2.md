# useEffect

`useEffect` es un Hook de React que permite ejecutar código como respuesta a cambios en el componente: al montarse, al actualizarse o al desmontarse. Se usa para efectos secundarios como peticiones a una API, manipulación del DOM o suscripción a eventos. Es el equivalente a los métodos de ciclo de vida `componentDidMount`, `componentDidUpdate` y `componentWillUnmount` de los componentes de clase.

## Sintaxis base

```js
useEffect(() => {
  // Código del efecto
}, [dependencias]);
```

El comportamiento depende del segundo parámetro:

---

### Sin segundo parámetro → se ejecuta en cada render

```js
useEffect(() => {
  // Código
});
```

> Se ejecuta después de cada renderizado del componente.

---

### Array vacío `[]` → se ejecuta solo una vez

```js
useEffect(() => {
  // Código
}, []);
```

> Se ejecuta únicamente cuando el componente se monta por primera vez.

---

### Función de limpieza (return) → se ejecuta al desmontar

```js
useEffect(() => {
  console.log("Componente montado");

  return () => {
    console.log("Componente desmontado"); // Se ejecuta al desaparecer del DOM
  };
}, []);
```

> El componente se desmonta cuando desaparece del DOM: al cambiar de ruta, cuando un condicional lo elimina (`{show && <Componente />}`), al cerrar un modal, etc. Se usa para limpiar suscripciones, timers o eventos que ya no son necesarios.

---

### Con dependencias → se ejecuta cuando cambian esos valores

```js
useEffect(() => {
  // Código
}, [estado1, estado2]);
```

> Se ejecuta cada vez que alguno de los valores del array cambia.

---

## Ejemplos

### Caso 1: sin parámetro vs array vacío

```js
import { useState, useEffect } from "react";

const MyComponent = () => {
  const [count, setCount] = useState(0);

  // Se ejecuta en cada render
  useEffect(() => {
    console.log("Se ejecuta en cada render");
  });

  // Se ejecuta solo la primera vez
  useEffect(() => {
    console.log("Se ejecuta solo al montar el componente");
  }, []);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count  + 1)}>Increment</button>
    </div>
  );
};

export default MyComponent;
```

---

### Caso 2: escuchando estados concretos

```js
import { useState, useEffect } from "react";
import Welcome from "./Welcome";

function DatosUsuario() {
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");
  const [info, setInfo] = useState("");

  // Solo se dispara cuando cambia "nombre"
  useEffect(() => {
    if (nombre !== "") console.log(`Nombre: ${nombre}`);
  }, [nombre]);

  // Solo se dispara cuando cambia "edad"
  useEffect(() => {
    if (edad !== "") console.log(`Edad: ${edad}`);
  }, [edad]);

  // Se ejecuta solo al montar
  useEffect(() => {
    console.log("Componente montado");
  }, []);

  const enviar = () => {
    setInfo([nombre, edad]);
  };

  return (
    <div>
      <Welcome name={nombre} />
      <input type="text" placeholder="Nombre" onChange={(e) => setNombre(e.target.value)} />
      <input type="text" placeholder="Edad" onChange={(e) => setEdad(e.target.value)} />
      <input type="button" value="Enviar" onClick={enviar} />
      {info && <p>Hola {info[0]}, tienes {info[1]} años</p>}
    </div>
  );
}

export default DatosUsuario;
```

---

### Caso 3: consumir una API (uso más habitual)

```js
import { useState, useEffect } from "react";

const FetchData = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.github.com/users/daviniadelarosa")
      .then((res) => res.json())
      .then((json) => {
        setData(json);
        setLoading(false);
      });
  }, []); // Array vacío: solo se lanza la petición al montar el componente

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <p>ID: {data.id}</p>
      <p>Avatar: {data.avatar_url}</p>
    </div>
  );
};

export default FetchData;
```