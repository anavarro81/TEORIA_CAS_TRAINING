# Naming clases CSS: SUIT CSS

SUIT CSS es una metodología de nomenclatura y estructura para CSS diseñada para el desarrollo de componentes de interfaz de usuario. 

Sus principales características son:

- **Enfoque en componentes:** Se centra en la creación de componentes reutilizables y modulares.

- **Convención de nombres:** Utiliza una combinación de PascalCase y camelCase para nombrar clases.

- **Estructura de clases:**
1. **Componentes:** Escritos en PascalCase (ej. .SearchForm)

2. **Descendientes:** Separados por un guion y en camelCase (ej. .SearchForm-textField)

3. **Modificadores:** Precedidos por dos guiones y en camelCase (ej. .SearchForm--advanced)

4. **Estados:** Usan el prefijo "is-" (ej. .SearchForm.is-active)

- **Utilidades:** Clases con prefijo "u-" para estilos reutilizables (ej. .u-floatLeft)

- **Variables:** Sigue una sintaxis específica para nombrar variables CSS3

-**Separación de utilidades y componentes:** Distingue entre clases de utilidad y componentes

- **Énfasis en la legibilidad:** La estructura de nombres ayuda a identificar fácilmente la función de cada clase4

- **Compatibilidad con frameworks:** Es especialmente útil para el desarrollo de aplicaciones basadas en componentes, como React o Angular

Busca mejorar la mantenibilidad, escalabilidad y colaboración en proyectos de desarrollo web, proporcionando una estructura clara y coherente para la organización del código CSS.

## Ejemplo 1: 

```html
<button class="Button Button--primary">Enviar</button>
<button class="Button Button--secondary">Cancelar</button>
```

```css
.Button {
    padding: 12px;
    font-size: 16px;
    border-radius: 5px;
    cursor: pointer;
}

.Button--primary {
    background-color: #007bff;
    color: white;
}

.Button--secondary {
    background-color: #6c757d;
    color: white;
}
```

## Ejemplo 2: 

```html
<div class="ProductCard">
    <img class="ProductCard-image" src="producto.jpg" alt="Producto">
    <h3 class="ProductCard-title">Nombre del Producto</h3>
    <p class="ProductCard-description">Descripción breve del producto.</p>
    <button class="ProductCard-button ProductCard-button--buy">Comprar</button>
</div>
```


```css
.ProductCard {
    border: 1px solid #ddd;
    padding: 15px;
}

.ProductCard-image {
    max-width: 100%;
}

.ProductCard-title {
    font-size: 18px;
    margin-top: 10px;
}

.ProductCard-description {
    color: #666;
}

.ProductCard-button {
    padding: 8px 12px;
    margin-top: 10px;
}

.ProductCard-button--buy {
    background-color: #28a745;
    color: white;
}
```