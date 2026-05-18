# Despliegue en Netlify desde GitHub

Netlify tiene integración directa con GitHub y además es desde junio de 2025 el **socio oficial de despliegue de Vite**, lo que significa que detecta automáticamente la configuración de un proyecto Vite sin necesidad de configurar nada manualmente.

---

## Requisitos previos

- Proyecto React 19 + Vite subido a un repositorio de GitHub
- Cuenta en [netlify.com](https://netlify.com) (puedes registrarte con tu cuenta de GitHub)

---

## Pasos

### 1. Conectar el repositorio

- En el dashboard de Netlify, haz clic en **"Add new site"**
- Selecciona **"Import an existing project"**
- Elige **GitHub** como proveedor
- Selecciona tu repositorio

### 2. Configurar el build

Netlify detecta automáticamente que es un proyecto Vite y rellena estos valores:

| Campo | Valor |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |

> No hay que cambiar nada, Netlify lo autodetecta.

### 3. Desplegar

Haz clic en **"Deploy site"**. En pocos segundos tendrás tu app en una URL pública del tipo:

```
https://nombre-aleatorio.netlify.app
```

---

## Despliegue continuo (CD)

A partir de aquí, cada vez que hagas `git push` a la rama principal, Netlify lanzará automáticamente un nuevo despliegue. No hay que hacer nada más.

```
git add .
git commit -m "nueva feature"
git push origin main
→ Netlify detecta el push y despliega automáticamente
```

---

## Archivo de configuración opcional: `netlify.toml`

Si tu proyecto usa React Router (rutas del lado del cliente), necesitas añadir este archivo en la raíz del proyecto para evitar errores 404 al recargar la página:

```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

> Sin este archivo, al recargar una ruta como `/about` Netlify devuelve un 404 porque busca un fichero físico que no existe.

---

## Variables de entorno

Si tu proyecto usa variables de entorno (fichero `.env`), añádelas en Netlify desde:

**Site settings → Environment variables → Add a variable**

En Vite, las variables de entorno deben empezar por `VITE_` para ser accesibles desde el código:

```
VITE_API_URL=https://api.miapp.com
```

```js
// Uso en el código
const apiUrl = import.meta.env.VITE_API_URL;
```

> El fichero `.env` nunca debe subirse a GitHub. Asegúrate de que está en el `.gitignore`.