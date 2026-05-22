# Ejercicio Grupal: Repositorio Organización, React y Jira

# Ejercicio grupal — Landing page empresa

## Guía de estilos común

Todos los componentes deben usar estas variables. Están definidas en `src/index.css` y las crea el profesor antes de empezar.

### Colores
```css
:root {
  --color-primary: #7C3AED;
  --color-primary-light: #EDE9FE;
  --color-secondary: #06B6D4;
  --color-dark: #1E1B4B;
  --color-gray: #6B7280;
  --color-light: #F9FAFB;
  --color-white: #FFFFFF;
}
```

### Botones — solo dos variantes
```css
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}

.btn-secondary {
  background-color: transparent;
  color: var(--color-primary);
  padding: 0.75rem 1.5rem;
  border: 2px solid var(--color-primary);
  border-radius: 999px;
  font-weight: 600;
  cursor: pointer;
}
```

### Tarjetas — solo dos variantes
```css
.card {
  background-color: var(--color-white);
  border-radius: 16px;
  padding: 2rem;
  box-shadow: 0 4px 6px rgba(0,0,0,0.07);
}

.card-highlight {
  background-color: var(--color-primary-light);
  border-radius: 16px;
  padding: 2rem;
  border-left: 4px solid var(--color-primary);
}
```

### Reglas generales
- Usar siempre las variables, nunca colores en duro
- Cada componente tiene su propio `.css` con el mismo nombre
- Ancho máximo del contenido: `1200px` centrado con `margin: 0 auto`
- Padding de sección: `5rem 2rem`
- Secciones alternas con fondo `var(--color-light)`

---

## Componentes

### DA-1 — Navbar
Barra de navegación fija en la parte superior.
- Logo con el nombre de la empresa a la izquierda
- Links de navegación: Inicio, Servicios, Equipo, Contacto
- Botón `.btn-primary` a la derecha con el texto "Contáctanos"
- Fondo blanco con `box-shadow` al hacer scroll

---

### DA-2 — Footer
Pie de página.
- Logo y descripción corta de la empresa a la izquierda
- Columna de links: Servicios, Equipo, Contacto
- Columna de redes sociales: LinkedIn, Twitter, GitHub (texto o emoji)
- Línea inferior con copyright
- Fondo `var(--color-dark)`, texto `var(--color-white)`

---

### DA-3 — Hero
Primera sección visible, la más importante visualmente.
- Título principal grande
- Subtítulo en `var(--color-gray)`
- Dos botones: `.btn-primary` y `.btn-secondary`
- Fondo con `var(--color-primary-light)`
- Contenido centrado horizontalmente

---

### DA-4 — Servicios
Sección con las tres áreas de trabajo de la empresa.
- Título de sección centrado
- 3 tarjetas `.card` en fila, cada una con:
  - Icono (emoji)
  - Título del servicio
  - Descripción corta
- Fondo `var(--color-light)`

---

### DA-5 — Sobre nosotros
Sección de presentación de la empresa.
- Título de sección
- Párrafo de descripción de la empresa
- 3 datos destacados en fila (ej: años de experiencia, proyectos realizados, clientes)
- Números grandes en `var(--color-primary)`

---

### DA-6 — Equipo
Sección con los miembros del equipo.
- Título de sección centrado
- 3 tarjetas `.card` en fila, cada una con:
  - Avatar circular con las iniciales (fondo `var(--color-primary)`, texto blanco)
  - Nombre completo
  - Cargo
- Fondo `var(--color-light)`

---

### DA-7 — Testimonios
Sección con opiniones de clientes.
- Título de sección centrado
- 3 tarjetas `.card-highlight` en fila, cada una con:
  - Texto del testimonio
  - Nombre del cliente
  - Empresa
- Usar `useState` para poder navegar entre testimonios con botones anterior/siguiente

---

### DA-8 — Formulario de contacto
Formulario para que los usuarios contacten con la empresa.
- Campos: Nombre, Email, Asunto, Mensaje
- Botón `.btn-primary` de envío
- Validación básica con `useState`: ningún campo puede estar vacío
- Mostrar mensaje de éxito tras enviar
- No hace falta backend, solo controlar el estado del formulario

---

### DA-9 — Mapa y dirección
Sección de localización de la empresa.
- Dirección, teléfono y email visibles en texto
- Mapa integrado con **Leaflet** centrado en la dirección de la empresa
- Instalar: `npm install leaflet react-leaflet`
- El mapa debe tener un marcador en la ubicación