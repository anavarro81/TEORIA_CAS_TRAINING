# Naming clases CSS: BEM

BEM (Block Element Modifier) es una metodología de nomenclatura para definir clases en HTML y CSS, diseñada para crear código más claro, mantenible y reutilizable. 

Esta metodología divide la estructura de los componentes en tres partes:

- **Bloque:** Representa un componente independiente con significado propio.

- **Elemento:** Partes más pequeñas dentro de un bloque, separadas por dos guiones bajos (__).

- **Modificador:** Variaciones o estados de un bloque o elemento, separados por dos guiones medios(--).

Veamos esto con ejemplos: 

## Ejemplo 1: Botón

```html
<button class="button button--primary">Enviar</button>
<button class="button button--secondary">Cancelar</button>

```

```css
.button {
    padding: 12px;
    font-size: 16px;
    border-radius: 5px;
    cursor: pointer;
}

.button--primary {
    background-color: #007bff;
    color: white;
}

.button--secondary {
    background-color: #6c757d;
    color: white;
}
```

## Ejemplo 2: Tarjetas

```html
<div class="product-card">
    <img class="product-card__image" src="producto.jpg" alt="Producto">
    <h3 class="product-card__title">Nombre del Producto</h3>
    <p class="product-card__description">Descripción breve del producto.</p>
    <button class="product-card__button product-card__button--buy">Comprar</button>
</div>

```

```css
.product-card {
    border: 1px solid #ddd;
    padding: 15px;
}

.product-card__image {
    max-width: 100%;
}

.product-card__title {
    font-size: 18px;
    margin-top: 10px;
}

.product-card__description {
    color: #666;
}

.product-card__button {
    padding: 8px 12px;
    margin-top: 10px;
}

.product-card__button--buy {
    background-color: #28a745;
    color: white;
}
```

