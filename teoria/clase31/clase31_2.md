# Ejemplo para aplicar estilos (Fuente: Documentación de React)

## 1: Cómo especificar una clase, atributo className

```js
<img className="avatar" src={user.imageUrl} />
```  

## 2: Aplicar estilos

```js
const products = [
  { title: 'Col', isFruit: false, id: 1 },
  { title: 'Ajo', isFruit: false, id: 2 },
  { title: 'Manzana', isFruit: true, id: 3 },
];

const colors = ['magenta','darkgreen']

export default function ShoppingList() {
  const listItems = products.map(product =>
    <li
      key={product.id}
      style={{
        color: product.isFruit ? colors[0] : colors[1]
      }}
    >
      {product.title}
    </li>
  );

  return (
    <ul>{listItems}</ul>
  );
}

```