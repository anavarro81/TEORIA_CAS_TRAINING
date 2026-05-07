# Props en React

Props, abreviatura de "properties" (propiedades), son un mecanismo en React para pasar datos desde un componente **padre a un componente hijo**. Las props permiten a los componentes ser dinámicos y reutilizables, ya que los datos necesarios para el componente se pasan como atributos del JSX.

## Características importantes de las props: 

1. **Inmutables:** Una vez que se pasan a un componente, las props no pueden ser modificadas por el componente hijo. Esto garantiza que los componentes se comporten de manera predecible.

2. **Unidireccionales:** Los datos fluyen en una sola dirección, de los componentes padres a los componentes hijos. Esto se llama "unidirectional data flow" (flujo de datos unidireccional) y es un principio fundamental de React.

3. **Accesibles en el Componente:** En un componente funcional, las props se acceden a través del argumento de la función. En un componente de clase, se acceden a través de this.props (Veremos un único ejemplo más adelante porque están cayendo en desuso).

## Ejemplo

### Componente Welcome.js (versión 1): 

```js
import React from 'react';

const Welcome = (props) => {
    return <h1>Hello, {props.name}</h1>;
};

export default Welcome;

```
### Componente Welcome.js (versión 2: con destructuring): 

```js
import React from 'react';

const Welcome = ({ name }) => {
    return <h1>Hello, {name}</h1>;
};

export default Welcome;


```

En la primera versión, props es pasado como un argumento a la función y luego se accede a props.name. En la segunda versión, se desestructura name directamente de props para simplificar el acceso a la propiedad.

### Uso del componente en App.js: 

```js
import logo from './logo.svg';
import './App.css';
import Welcome from './components/Welcome';

function App() {
  return (
    <div className="App">
      <Welcome name="Rosa"/>
      <Welcome name="Carlos"/>
      <Welcome name="Manuel"/>
    </div>
  );
}

export default App;
```


### Mismo ejemplo sin props: 

Como tenemos que poner un nombre diferente a cada Welcome, tendríamos que crear un componente por cada name.

## Ejercicio

Simplifica el ejercicio del formulario usando props.