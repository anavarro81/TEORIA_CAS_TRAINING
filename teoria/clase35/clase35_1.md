# Context API

La Context API de React es una forma de compartir datos entre componentes sin necesidad de pasar props manualmente a través de cada nivel del árbol de componentes, incluso de hijos a padres.
Esto es especialmente útil para datos que necesitan ser accesibles globalmente, como el idioma de la aplicación, el tema (oscuro o claro), o los datos de autenticación del usuario.

## Ejemplo 1: Cambio de tema de un botón

### ThemeContext.jsx

```jsx
import { createContext, useState } from 'react';

export const ThemeContext = createContext({
  theme: 'light',
  toggleTheme: () => {}
});

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
```

### ThemeButton.jsx

```jsx
import { use } from 'react';
import { ThemeContext } from './ThemeContext';

function ThemeButton() {
  const { theme, toggleTheme } = use(ThemeContext);

  return (
    <button
      onClick={toggleTheme}
      style={{
        backgroundColor: theme === 'light' ? '#fff' : '#333',
        color: theme === 'light' ? '#000' : '#fff',
        padding: '10px 20px',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer'
      }}
    >
      Toggle Theme
    </button>
  );
}

export default ThemeButton;
```

### App.jsx

```jsx
import { ThemeProvider } from './components/ThemeContext';
import ThemeButton from './components/ThemeButton';

function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>Context API Example</h1>
        <ThemeButton />
      </div>
    </ThemeProvider>
  );
}

export default App;
```

- **ThemeContext:** Se crea un contexto para el tema de la aplicación.
- **ThemeProvider:** El Provider envuelve la aplicación y proporciona el valor del tema (`theme`) y la función `toggleTheme` que alterna entre temas claro y oscuro.
- **ThemeButton:** Un botón que utiliza el contexto para cambiar su apariencia según el tema actual y alternar entre temas cuando se hace clic.

---

## Ejemplo 2: Simulación de autenticación

### AuthContext.jsx

```jsx
import { createContext, useState } from 'react';

export const AuthContext = createContext({
  user: null,
  login: () => {},
  logout: () => {}
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState('davinia');

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
```

### UserProfile.jsx

```jsx
import { use } from 'react';
import { AuthContext } from './AuthContext';

function UserProfile() {
  const { user, logout } = use(AuthContext);

  if (!user) {
    return <p>No user logged in</p>;
  }

  return (
    <div>
      <h2>Welcome, {user}</h2>
      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default UserProfile;
```

### App.jsx

```jsx
import { AuthProvider } from './components/AuthContext';
import UserProfile from './components/UserProfile';

function App() {
  return (
    <AuthProvider>
      <div>
        <h1>User Authentication Example</h1>
        <UserProfile />
      </div>
    </AuthProvider>
  );
}

export default App;
```

---

## Ejercicio

Modifica la tienda de Pokémon de manera que el Context se use para el carrito

- **Props** — para pasar datos entre componentes padre e hijo
- **Hooks** — `useState` para el carrito, `useEffect` para llamar a la [PokéAPI](https://pokeapi.co/)
- **Context** — para compartir el carrito de compra globalmente entre componentes

### Requisitos mínimos

- Mostrar un listado de Pokémons obtenidos de la API
- Poder añadir Pokémons al carrito
- Mostrar el carrito con los Pokémons añadidos y la opción de eliminarlos
- El estado del carrito debe vivir en un Context accesible desde cualquier componente