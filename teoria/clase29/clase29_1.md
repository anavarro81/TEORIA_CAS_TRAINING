# Inicio trabajo con componentes

## Ejemplo creación de varios componentes

### Paso 1: Crea una nueva aplicación React.

### Paso 2: Crea dentro de src el directorio "components"

### Paso 3: Crea el componente BotonPar.js, con el siguiente código: 

```js
export default function BotonPar() {
  return (
    <button>Soy un botón fila par</button>
  );
}
```

### Paso 4: Crea el componente BotonImpar.js, con el siguiente código: 

```js
export default function BotonImpar() {
  return (
    <button>Soy un botón fila impar</button>
  );
}
```

### Paso 5: Crea el componente TableBody.js, con el siguiente código: 

```js
import React from 'react';
import BotonPar from './BotonPar';
import BotonImpar from './BotonImpar';

export default function TableBody() {
  const data = [
    { name: "Davinia", lastname: "de la Rosa" },
    { name: "Pedro", lastname: "Pérez" }
  ];

  return (
    <tbody>
      {data.map((item, index) => ( index%2 == 0 ? 
        <tr>
          <td>{item.name}</td>
          <td>{item.lastname}</td>
          <td><BotonPar/></td>
        </tr>
        :
        <tr>
          <td>{item.name}</td>
          <td>{item.lastname}</td>
          <td><BotonImpar/></td>
        </tr>
      ))}
    </tbody>
  );
}
```

### Paso 6: Crea el componente Table.js, con el siguiente código: 

```js
import TableBody from './TableBody';
export default function Table() {
  return (

    <table>
      <tr>
        <th>Nombre</th>
        <th>Apellidos</th>
      </tr>
      <TableBody/>
    </table>

  );
}

```

### Paso 7: Deja el fichero App.js como sigue: 

```js
import logo from './logo.svg';
import './App.css';
import Table from './components/Table';

function App() {
  return (
    <div className="App">
      <Table/>
    </div>
  );
}

export default App;

```

### Ejercicio: 

Basándote en el siguiente ejercicio, realiza un proyecto React que replique el formulario, teniendo en cuenta que debes realizar el máximo número de componentes posibles siempre que tenga sentido y de momento sólo nos vamos a centrar en lo visual: 

[Ejercicio](https://desarrolloweb.dlsi.ua.es/libros/html-css/ejercicio-formularios-2)

No olvides añadir un header y un footer, además del propio formulario.