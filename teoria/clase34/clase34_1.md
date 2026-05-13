# Ejemplo React Router: Uso de páginas

## Instalamos react-router-dom:

```
npm install react-router-dom@latest
```

## Estructura del proyecto:

```
my-react-app/
│
├── public/
│   └── images/
│       └── product.jpg
│
└── src/
    ├── components/
    │   ├── Footer.jsx
    │   ├── Header.jsx
    │   ├── NavBar.jsx
    |   └── Product.jsx
    ├── pages/
    │   ├── Home.jsx
    │   ├── About.jsx
    │   ├── NotFound.jsx
    │   └── ProductList.jsx
    ├── App.jsx
    └── main.jsx
```

## Ficheros:

### components/Header.jsx

```jsx
export default function Header() {
  return (
    <header>
      <h1>Tienda Online</h1>
    </header>
  );
}
```

### components/Footer.jsx

```jsx
export default function Footer() {
  return (
    <footer>
      <p>© 2024 Tienda Online. Todos los derechos reservados.</p>
    </footer>
  );
}
```

### components/NavBar.jsx

```jsx
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Inicio</Link>
        </li>
        <li>
          <Link to="/about">Acerca de</Link>
        </li>
        <li>
          <Link to="/products">Productos</Link>
        </li>
      </ul>
    </nav>
  );
}
```

### components/Product.jsx

```jsx
// Un componente que representa un solo producto
export default function Product({ product, onAddToCart }) {
  return (
    <div className="product">
      <img src={product.image} alt={product.name} width="100" />
      <h3>{product.name}</h3>
      <p>{product.price}</p>
      <button onClick={() => onAddToCart(product)}>Añadir al carrito</button>
    </div>
  );
}
```

### pages/Home.jsx

```jsx
export default function Home() {
  return (
    <div>
      <h2>Bienvenido a la Tienda Online</h2>
      <p>Esta es la página de inicio.</p>
    </div>
  );
}
```

### pages/About.jsx

```jsx
export default function About() {
  return (
    <div>
      <h2>Acerca de Nosotros</h2>
      <p>Esta es la página de información sobre nuestra tienda.</p>
    </div>
  );
}
```

### pages/NotFound.jsx

```jsx
export default function NotFound() {
  return (
    <div>
      <h2>404 - Página No Encontrada</h2>
      <p>Lo sentimos, la página que buscas no existe.</p>
    </div>
  );
}
```

### pages/ProductList.jsx

```jsx
import { useState } from "react";
import "../App.css"; // Importa el archivo CSS para los estilos
import Product from "../components/Product";

// Componente principal que maneja la lista de productos y el carrito
export default function ProductList() {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Producto 1", price: "$10", image: "/images/product.jpg" },
    { id: 2, name: "Producto 2", price: "$20", image: "/images/product.jpg" },
    { id: 3, name: "Producto 3", price: "$30", image: "/images/product.jpg" },
    { id: 4, name: "Producto 4", price: "$40", image: "/images/product.jpg" },
    { id: 5, name: "Producto 5", price: "$50", image: "/images/product.jpg" },
  ];

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h1>Catálogo de Productos</h1>
      <div className="product-list">
        {products.map((product) => (
          <Product
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
          />
        ))}
      </div>

      <h2>Carrito</h2>
      <ul>
        {cart.map((item, index) => (
          <li key={index}>
            {item.name} - {item.price}
          </li>
        ))}
      </ul>
    </div>
  );
}
```

### App.jsx

```jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import ProductList from "./pages/ProductList";
import NotFound from "./pages/NotFound";
import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Header />
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<ProductList />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
```

### main.jsx

```jsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## Ejercicio

Crea una simulación de una tienda de la temática que quieras, simula algún funcionamiento del carrito y usa react-router-dom para tener varias páginas a las que redirigir