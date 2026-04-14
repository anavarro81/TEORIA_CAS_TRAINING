# HTTP — Teoría básica para JS con Firebase

## ¿Qué es HTTP?

HTTP (HyperText Transfer Protocol) es el protocolo que define cómo se comunican el navegador y un servidor. Cada vez que tu aplicación lee o guarda datos, ocurre una conversación entre dos partes:

- **Cliente** — el navegador (o tu código JS) que hace la petición.
- **Servidor** — la máquina que responde con datos o confirma una acción.

Esa conversación siempre sigue el mismo esquema: el cliente envía una **request** y el servidor devuelve una **response**.

> En este curso el servidor es Firebase. Tú no lo configuras, pero sigue respondiendo exactamente igual que cualquier servidor HTTP.

---

## Anatomía de una petición

```
MÉTODO  /ruta/del/recurso  HTTP/1.1
Host: tu-proyecto.firebaseio.com
Content-Type: application/json

{ "cuerpo": "opcional, solo en POST y PUT" }
```

| Parte | Qué es |
|---|---|
| **Método** | La intención de la petición (leer, crear, actualizar, borrar) |
| **URL** | La dirección exacta del recurso |
| **Headers** | Metadatos de la petición (tipo de contenido, autenticación…) |
| **Body** | Los datos que se envían (solo en algunos métodos) |

---

## Anatomía de una respuesta

```
HTTP/1.1  200  OK
Content-Type: application/json

{ "nombre": "Ana", "edad": 25 }
```

El elemento más importante es el **código de estado**.

---

## Códigos de estado HTTP

Los códigos se agrupan por su primer dígito.

| Rango | Significado | Ejemplos frecuentes |
|---|---|---|
| **2xx** | Éxito | `200 OK`, `201 Created`, `204 No Content` |
| **3xx** | Redirección | `301 Moved Permanently`, `304 Not Modified` |
| **4xx** | Error del cliente | `400 Bad Request`, `401 Unauthorized`, `403 Forbidden`, `404 Not Found` |
| **5xx** | Error del servidor | `500 Internal Server Error`, `503 Service Unavailable` |

### Los que más verás con Firebase

- `200` — Lectura o actualización correcta.
- `201` — Documento creado correctamente.
- `400` — Los datos enviados tienen algún formato incorrecto.
- `401` — No estás autenticado (Firebase no reconoce tu sesión).
- `403` — Estás autenticado pero las reglas de Firestore no te dan permiso.
- `404` — El recurso que pides no existe.
- `500` — Algo falló en el servidor (poco frecuente con Firebase).

---

## Métodos HTTP

Los métodos indican **qué quieres hacer** con el recurso. Se asocian directamente con las operaciones **CRUD**.

| Método | CRUD | Para qué sirve | Lleva body |
|---|---|---|---|
| `GET` | Read | Obtener datos | No |
| `POST` | Create | Crear un recurso nuevo | Sí |
| `PUT` | Update | Reemplazar un recurso completo | Sí |
| `PATCH` | Update | Actualizar campos concretos | Sí |
| `DELETE` | Delete | Eliminar un recurso | No |

### GET — leer

Pide datos al servidor. No modifica nada. Nunca lleva body.

```js
// Ejemplo conceptual de lo que hace Firebase SDK por debajo
// GET https://proyecto.firebaseio.com/usuarios/ana.json

const docRef = doc(db, "usuarios", "ana");
const snap = await getDoc(docRef);
```

### POST — crear

Envía datos para crear un recurso nuevo. El servidor asigna el identificador.

```js
// POST https://proyecto.firebaseio.com/usuarios.json
// Body: { "nombre": "Ana", "edad": 25 }

await addDoc(collection(db, "usuarios"), {
  nombre: "Ana",
  edad: 25
});
```

### PUT — reemplazar

Sustituye el recurso completo. Si omites un campo, ese campo desaparece.

```js
// PUT https://proyecto.firebaseio.com/usuarios/ana.json
// Body: { "nombre": "Ana", "edad": 26 }  ← reemplaza todo el documento

await setDoc(doc(db, "usuarios", "ana"), {
  nombre: "Ana",
  edad: 26
});
```

### PATCH — actualizar campos

Modifica solo los campos que envías. El resto del documento no se toca.

```js
// PATCH https://proyecto.firebaseio.com/usuarios/ana.json
// Body: { "edad": 26 }  ← solo actualiza edad

await updateDoc(doc(db, "usuarios", "ana"), {
  edad: 26
});
```

### DELETE — eliminar

Borra el recurso. No lleva body.

```js
// DELETE https://proyecto.firebaseio.com/usuarios/ana.json

await deleteDoc(doc(db, "usuarios", "ana"));
```

---

## La relación con Firebase SDK

Firebase ofrece un SDK de JS que abstrae las peticiones HTTP. No escribes `fetch` a mano, pero por debajo ocurre exactamente lo mismo.

| Función SDK | Método HTTP equivalente |
|---|---|
| `getDoc` / `getDocs` | `GET` |
| `addDoc` | `POST` |
| `setDoc` | `PUT` |
| `updateDoc` | `PATCH` |
| `deleteDoc` | `DELETE` |

Entender HTTP te permite:
- Leer los errores del panel Network de DevTools cuando una petición falla.
- Interpretar los códigos de estado que Firebase devuelve.
- Saber qué operación estás haciendo en cada llamada del SDK.

---

## fetch — la alternativa nativa de JS

Aunque con Firebase casi siempre usarás el SDK, conviene conocer `fetch` porque es la API nativa del navegador para hacer peticiones HTTP.

```js
// GET
const res = await fetch("https://api.ejemplo.com/usuarios");
const data = await res.json();

// POST
const res = await fetch("https://api.ejemplo.com/usuarios", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ nombre: "Ana", edad: 25 })
});
```

`fetch` devuelve una promesa con la respuesta. Para leer el cuerpo hay que llamar a `.json()`, que también es una promesa.

```js
// Manejo de errores básico
const res = await fetch(url);

if (!res.ok) {
  // res.ok es true para códigos 2xx
  throw new Error(`Error ${res.status}: ${res.statusText}`);
}

const data = await res.json();
```

> `fetch` no lanza un error automáticamente si el servidor responde con `404` o `500`. Solo rechaza la promesa si hay un fallo de red. Por eso es importante comprobar siempre `res.ok`.

---

## Resumen rápido

```
Cliente  ──[request]──▶  Servidor
         ◀──[response]──

Request  =  método + URL + headers + body (opcional)
Response =  código de estado + headers + body (opcional)

GET    → leer     (sin body)
POST   → crear    (con body)
PUT    → reemplazar completo (con body)
PATCH  → actualizar parcial  (con body)
DELETE → borrar   (sin body)

2xx = éxito  |  4xx = error tuyo  |  5xx = error servidor
```