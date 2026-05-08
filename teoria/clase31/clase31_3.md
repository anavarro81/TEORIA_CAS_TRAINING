# Introducción a Hooks

## Definición
Un Hook en React es una función especial que permite a los componentes funcionales utilizar características de React, como el estado y el ciclo de vida, que anteriormente solo estaban disponibles en los componentes de clase. Los Hooks proporcionan una forma "sencilla y flexible" de trabajar con el estado y otros aspectos de React sin necesidad de utilizar componentes de clase.


## Estado (State) en React
El estado en React es un objeto que representa la información o datos que cambian con el tiempo y afectan cómo se renderiza un componente. El estado permite que los componentes de React sean dinámicos e interactivos. Cada vez que el estado cambia, React vuelve a renderizar el componente para reflejar la nueva información.

Un ejemplo de esto puede ser cuando ponemos una app web en modo oscuro o no, el modo en el que se encuentra se puede almacenar en un estado cuando el usuario lo seleccione y al cambiar se vuelve a pintar en "blanco" o "negro".

Es muy frecuente necesitar almacenar y ser capaces de gestionar información relevante para el componente y que no sea estática como las props, aquí entra en juego el primer Hook que vamos a ver: 

## useState
Es un Hook en React que permite a los componentes funcionales manejar el estado. Introducido en React 16.8, useState proporciona una manera de añadir y gestionar el estado local en componentes funcionales, algo que anteriormente solo se podía hacer en componentes de clase.

Es una función que toma el valor inicial del estado y devuelve un array con dos elementos:

1. El estado actual: Este es el valor del estado en el momento actual.
2. Una función para actualizar el estado: Esta función se utiliza para cambiar el valor del estado. Cuando se llama a esta función, React vuelve a renderizar el componente con el nuevo estado.

### Sintaxis de useState

```js
const [state, setState] = useState(initialState);

```

### Ejemplo 1: Contador y botón (Fuente: Documentación de React)

```js
import {useState} from 'react';
export default function MyButton() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
  }

  return (
    <button onClick={handleClick}>
      Hiciste clic {count} veces
    </button>
  );
}
```

## Ejemplo 2: Input de texto

```js
import { useState } from 'react';

const TextInput = () => {
  const [text, setText] = useState('');

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div>
      <input type="text" value={text} onChange={handleChange} />
      <p>You typed: {text}</p>
    </div>
  );
};

export default TextInput;

```

### Ejemplo 3: Visibilidad de elemento por evento: 

```js
import { useState } from 'react';

const ToggleVisibility = () => {
  const [isVisible, setIsVisible] = useState(true);

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
  };

  return (
    <div>
      <button onClick={toggleVisibility}>
        {isVisible ? 'Hide' : 'Show'}
      </button>
      {isVisible && <p>This is a toggleable paragraph.</p>}
    </div>
  );
};

export default ToggleVisibility;

```

## Ejercicios 

### 1. Formulario de Registro Simple: 

1. Crea un componente funcional llamado RegistrationForm que:

2. Inicialice el estado para dos campos de entrada: "nombre de usuario" y "correo electrónico", ambos comenzando como cadenas vacías.

3. Tenga un formulario con dos campos de entrada y un botón de envío.

4. Actualice el estado correspondiente cada vez que el usuario escriba en uno de los campos de entrada.

5. Muestre los valores actuales de "nombre de usuario" y "correo electrónico" debajo del formulario en tiempo real.

Requisitos:

1. Utiliza el Hook useState para manejar el estado de los campos del formulario.

2. Muestra los valores ingresados debajo del formulario en tiempo real a medida que el usuario escribe.

### 2. Lista de Tareas (To-Do List)

1. Crea un componente funcional llamado TodoList que:

2. Inicialice el estado con un array vacío para almacenar las tareas.

3. Tenga un campo de entrada y un botón para agregar nuevas tareas.

4. Cuando el usuario escriba una tarea en el campo de entrada y haga clic en el botón "Agregar tarea", la tarea debe agregarse al array de tareas y mostrarse en una lista debajo del campo de entrada.

Requisitos:
1. Utiliza el Hook useState para manejar el estado del array de tareas y del campo de entrada.

2. Implementa la funcionalidad para agregar indicada.

BONUS: 

1. Implementa el elimiar tareas, por medio de un botón (si se pulsa el botón se elimina la última)

2. Implementa el elimiar tareas de manera que el usuario pueda elegir la tarea que quiere eliminar.

