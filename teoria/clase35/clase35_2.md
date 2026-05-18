# Redux

Redux es una librería JavaScript muy pequeña (apenas 2KB en total), con muy poco código. Su API apenas son 5 funciones y lo más importante es que es JavaScript puro, por lo que es externa a cualquier framework y puede utilizarse con cualquier librería o framework (Angular, Polymer, React, etc...)

## ¿Qué hace Redux?

Redux se encarga en cierta manera de desacoplar ("independizar") el estado global de una aplicación web (en Front-End) de la parte visual, es decir los componentes.

---

# Los 3 conceptos clave de Redux

### 1. Una única "fuente de la verdad"

Redux utiliza un único almacenamiento (Store), sería como un atributo estático compartido por todo el código. Todo el estado queda almacenado en un árbol. En JavaScript esto podríamos hacerlo de la siguiente manera:

```js
const initialState = {
  user: {
    error: null,
    isLoading: true,
    avatar: null,
    email: null,
  },
  products: {
    list: [],
    error: null,
    isLoading: true,
  },
};
```

### 2. El estado es de sólo lectura

No podemos modificar el estado directamente, sólo podemos leer de él para representarlo en la vista. Si queremos modificarlo, lo tenemos que hacer a través de acciones (sería como si no dispusiéramos de método set).

Una acción es simplemente un objeto JavaScript que incluye al menos un atributo `type` que indica el tipo de acción que estamos emitiendo y, en caso de que haya datos asociados al cambio, un atributo con esos datos:

```js
{
  type: 'LOAD_PRODUCTS',
  products: products
}
```

Estas acciones suelen devolverse a través de un Action Creator:

```js
function loadProducts(products) {
  return {
    type: "LOAD_PRODUCTS",
    products,
  };
}
```

### 3. Cambios con funciones puras

No podemos modificar el estado directamente — tiene que ser a través de acciones. Para especificar cómo realizar los cambios en el árbol del estado utilizamos funciones puras llamadas **reducers**.

El reducer es simplemente una función que recibe dos parámetros, el estado inicial y una acción, y dependiendo del tipo de acción realizará una operación u otra en el estado. Siempre de manera inmutable: no podemos modificar el estado, sino crear una copia a partir del anterior. De esta forma es más fácil rastrear posibles errores.

```js
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM':
      return state.concat(action.item);
    case 'REMOVE_ITEM':
      // ...
    default:
      return state;
  }
}
```

---

# Aplicación React Redux

Hoy en día Redux se usa junto con **Redux Toolkit (RTK)**, que es la forma oficial y recomendada. RTK simplifica enormemente la configuración y elimina código repetitivo.

## Instalación

1. Crear el proyecto con Vite:

```bash
npm create vite@latest react-redux-app -- --template react
cd react-redux-app
```

2. Instalar las dependencias:

```bash
npm install @reduxjs/toolkit react-redux classnames
```

## Estructura del proyecto

```
src/
├── components/
│   ├── AddTodo.jsx
│   ├── Todo.jsx
│   ├── TodoList.jsx
│   └── VisibilityFilters.jsx
├── redux/
│   ├── store.js
│   ├── todosSlice.js
│   ├── visibilityFilterSlice.js
│   └── selectors.js
├── constants.js
├── TodoApp.jsx
├── styles.css
└── main.jsx
```

---

## Constantes

### `constants.js`

```js
export const VISIBILITY_FILTERS = {
  ALL: "Todas las tareas",
  COMPLETED: "Completadas",
  INCOMPLETE: "Incompletadas",
};
```

---

## Redux: Slices y Store

Con Redux Toolkit, los **slices** agrupan en un solo sitio el estado inicial, los reducers y las acciones. Ya no necesitamos ficheros separados para `actionTypes.js` y `actions.js`.

### `redux/todosSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit';

let nextTodoId = 0;

const todosSlice = createSlice({
  name: 'todos',
  initialState: {
    allIds: [],
    byIds: {},
  },
  reducers: {
    addTodo: (state, action) => {
      const id = ++nextTodoId;
      state.allIds.push(id);
      state.byIds[id] = { content: action.payload, completed: false };
    },
    toggleTodo: (state, action) => {
      const id = action.payload;
      state.byIds[id].completed = !state.byIds[id].completed;
    },
  },
});

export const { addTodo, toggleTodo } = todosSlice.actions;
export default todosSlice.reducer;
```

### `redux/visibilityFilterSlice.js`

```js
import { createSlice } from '@reduxjs/toolkit';
import { VISIBILITY_FILTERS } from '../constants';

const visibilityFilterSlice = createSlice({
  name: 'visibilityFilter',
  initialState: VISIBILITY_FILTERS.ALL,
  reducers: {
    setFilter: (_, action) => action.payload,
  },
});

export const { setFilter } = visibilityFilterSlice.actions;
export default visibilityFilterSlice.reducer;
```

### `redux/selectors.js`

```js
import { VISIBILITY_FILTERS } from '../constants';

export const getTodosState = (store) => store.todos;

export const getTodoList = (store) =>
  getTodosState(store) ? getTodosState(store).allIds : [];

export const getTodoById = (store, id) =>
  getTodosState(store) ? { ...getTodosState(store).byIds[id], id } : {};

export const getTodos = (store) =>
  getTodoList(store).map((id) => getTodoById(store, id));

export const getTodosByVisibilityFilter = (store, visibilityFilter) => {
  const allTodos = getTodos(store);
  switch (visibilityFilter) {
    case VISIBILITY_FILTERS.COMPLETED:
      return allTodos.filter((todo) => todo.completed);
    case VISIBILITY_FILTERS.INCOMPLETE:
      return allTodos.filter((todo) => !todo.completed);
    case VISIBILITY_FILTERS.ALL:
    default:
      return allTodos;
  }
};
```

### `redux/store.js`

```js
import { configureStore } from '@reduxjs/toolkit';
import todosReducer from './todosSlice';
import visibilityFilterReducer from './visibilityFilterSlice';

export default configureStore({
  reducer: {
    todos: todosReducer,
    visibilityFilter: visibilityFilterReducer,
  },
});
```

---

## Componentes

En lugar de `connect()`, ahora usamos los hooks `useSelector` para leer del store y `useDispatch` para lanzar acciones.

### `components/AddTodo.jsx`

```jsx
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../redux/todosSlice';

function AddTodo() {
  const [input, setInput] = useState('');
  const dispatch = useDispatch();

  const handleAddTodo = () => {
    if (!input.trim()) return;
    dispatch(addTodo(input));
    setInput('');
  };

  return (
    <div>
      <input onChange={(e) => setInput(e.target.value)} value={input} />
      <button className="add-todo" onClick={handleAddTodo}>
        Añadir Tarea
      </button>
    </div>
  );
}

export default AddTodo;
```

### `components/Todo.jsx`

```jsx
import { useDispatch } from 'react-redux';
import cx from 'classnames';
import { toggleTodo } from '../redux/todosSlice';

function Todo({ todo }) {
  const dispatch = useDispatch();

  return (
    <li className="todo-item" onClick={() => dispatch(toggleTodo(todo.id))}>
      {todo.completed ? '👌' : '👋'}{' '}
      <span
        className={cx(
          'todo-item__text',
          todo.completed && 'todo-item__text--completed'
        )}
      >
        {todo.content}
      </span>
    </li>
  );
}

export default Todo;
```

### `components/TodoList.jsx`

```jsx
import { useSelector } from 'react-redux';
import Todo from './Todo';
import { getTodosByVisibilityFilter } from '../redux/selectors';

function TodoList() {
  const visibilityFilter = useSelector((state) => state.visibilityFilter);
  const todos = useSelector((state) =>
    getTodosByVisibilityFilter(state, visibilityFilter)
  );

  return (
    <ul className="todo-list">
      {todos && todos.length
        ? todos.map((todo) => <Todo key={`todo-${todo.id}`} todo={todo} />)
        : 'No hay tareas'}
    </ul>
  );
}

export default TodoList;
```

### `components/VisibilityFilters.jsx`

```jsx
import { useSelector, useDispatch } from 'react-redux';
import cx from 'classnames';
import { setFilter } from '../redux/visibilityFilterSlice';
import { VISIBILITY_FILTERS } from '../constants';

function VisibilityFilters() {
  const activeFilter = useSelector((state) => state.visibilityFilter);
  const dispatch = useDispatch();

  return (
    <div className="visibility-filters">
      {Object.keys(VISIBILITY_FILTERS).map((filterKey) => {
        const currentFilter = VISIBILITY_FILTERS[filterKey];
        return (
          <span
            key={`visibility-filter-${currentFilter}`}
            className={cx('filter', currentFilter === activeFilter && 'filter--active')}
            onClick={() => dispatch(setFilter(currentFilter))}
          >
            {currentFilter}
          </span>
        );
      })}
    </div>
  );
}

export default VisibilityFilters;
```

---

## App y punto de entrada

### `TodoApp.jsx`

```jsx
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import VisibilityFilters from './components/VisibilityFilters';
import './styles.css';

export default function TodoApp() {
  return (
    <div className="todo-app">
      <h1>REDUX-REACT</h1>
      <AddTodo />
      <TodoList />
      <VisibilityFilters />
    </div>
  );
}
```

### `main.jsx`

```jsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './redux/store';
import TodoApp from './TodoApp';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <TodoApp />
    </Provider>
  </StrictMode>
);
```

### `styles.css`

```css
.todo-app {
  display: flex;
  flex-direction: column;
  text-align: center;
  width: 20%;
  margin-left: 40%;
  font-family: sans-serif;
}

.add-todo {
  margin-left: 0.5rem;
}

.todo-list {
  margin-top: 1rem;
  text-align: left;
  list-style: none;
}

.todo-item {
  font-family: monospace;
  cursor: pointer;
  line-height: 1.5;
}

.todo-item__text--completed {
  text-decoration: line-through;
  color: lightgray;
}

.filter {
  padding: 0.3rem 0;
  margin: 0 0.3rem;
  cursor: pointer;
}

.filter--active {
  border-bottom: 1px solid black;
}
```

---

## Resumen del flujo Redux

```
Componente → dispatch(acción) → Slice reducer → Store actualizado → useSelector re-renderiza
```

- **Store** — única fuente de la verdad, creado con `configureStore`
- **Slice** — agrupa estado inicial, reducers y acciones en un solo fichero
- **useDispatch** — hook para lanzar acciones desde un componente
- **useSelector** — hook para leer datos del store desde un componente
- **Provider** — envuelve la app y da acceso al store a todos los componentes