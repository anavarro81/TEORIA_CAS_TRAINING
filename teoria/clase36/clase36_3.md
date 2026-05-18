# Docker

## ¿Qué es Docker?

Imagina que tienes una aplicación funcionando perfectamente en tu ordenador, pero cuando la mandas a un compañero o la subes a un servidor, deja de funcionar porque tiene otra versión de Node, otro sistema operativo, o le falta alguna dependencia.

**Docker soluciona exactamente ese problema.**

Docker te permite empaquetar tu aplicación junto con todo lo que necesita para funcionar (sistema operativo base, dependencias, configuración...) en una caja llamada **contenedor**. Esa caja funciona igual en cualquier máquina que tenga Docker instalado, sin importar el sistema operativo o lo que tenga instalado.

> "Si funciona en mi máquina, funcionará en cualquier máquina."

---

## Conceptos clave

Antes de empezar, hay tres conceptos que tienes que tener claros:

### 🖼️ Imagen
Es la "receta" o plantilla de tu aplicación. Define qué sistema operativo usar, qué instalar y cómo arrancar la app. Una imagen no se ejecuta, se usa para crear contenedores. Es como un molde.

### 📦 Contenedor
Es una imagen en ejecución. A partir de una misma imagen puedes crear muchos contenedores. Es como el pastel hecho a partir del molde.

### 📄 Dockerfile
Es el fichero de texto donde escribes las instrucciones para construir tu imagen. Docker lo lee y construye la imagen paso a paso.

```
Dockerfile → (docker build) → Imagen → (docker run) → Contenedor
```

---

## Instalación

### Windows

1. Descarga **Docker Desktop** desde [https://www.docker.com/products/docker-desktop](https://www.docker.com/products/docker-desktop)
2. Ejecuta el instalador y sigue los pasos
3. Reinicia el ordenador si te lo pide
4. Abre Docker Desktop y espera a que el icono de la ballena esté en verde

> Docker Desktop incluye todo lo necesario: el motor de Docker y una interfaz gráfica para ver tus contenedores e imágenes.

### Verificar que está instalado

Abre una terminal y ejecuta:

```bash
docker --version
```

Deberías ver algo como:

```
Docker version 26.1.0, build ...
```

---

## Comandos básicos

Antes del ejemplo, estos son los comandos que vas a usar:

```bash
# Ver las imágenes que tienes descargadas
docker images

# Ver los contenedores que están corriendo ahora mismo
docker ps

# Ver TODOS los contenedores (incluso los parados)
docker ps -a

# Construir una imagen a partir de un Dockerfile
# El punto (.) indica que el Dockerfile está en el directorio actual
docker build -t nombre-de-la-imagen .

# Ejecutar un contenedor a partir de una imagen
# -p 8080:80 → puerto de tu máquina : puerto del contenedor
# -d → en segundo plano (detached)
docker run -d -p 8080:80 nombre-de-la-imagen

# Parar un contenedor
docker stop id-del-contenedor

# Eliminar un contenedor
docker rm id-del-contenedor

# Eliminar una imagen
docker rmi nombre-de-la-imagen
```

---

## Ejemplo: Dockerizar una app React + Vite

Vamos a crear una app React sencilla y meterla en Docker para que funcione en cualquier máquina.

### 1. Crear la app

```bash
npm create vite@latest mi-app-docker -- --template react
cd mi-app-docker
npm install
```

Comprueba que funciona en local:

```bash
npm run dev
```

### 2. Entender qué hace Docker con una app React

Una app React + Vite, cuando se construye para producción, genera una carpeta `/dist` con ficheros estáticos (HTML, CSS y JS). Esos ficheros no necesitan Node para funcionar, solo necesitan un servidor web que los sirva.

Docker va a hacer dos cosas:

1. **Construir la app** con Node dentro del contenedor (`npm run build`)
2. **Servir el resultado** con **Nginx**, que es un servidor web muy ligero y rápido

```
Node (construye) → /dist → Nginx (sirve) → Tu navegador
```

Esto se llama **build multi-etapa**: usamos dos "fases" dentro del mismo Dockerfile para que el resultado final solo contenga lo estrictamente necesario para servir la app, sin Node ni el código fuente.

### 3. Crear el Dockerfile

En la raíz del proyecto (al mismo nivel que `package.json`), crea un fichero llamado exactamente `Dockerfile` (sin extensión):

```dockerfile
# ── ETAPA 1: Construir la app ──────────────────────────────────────────────
# Usamos una imagen de Node ligera (alpine = versión mínima de Linux)
FROM node:20-alpine AS build

# Establecemos el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copiamos primero solo los ficheros de dependencias
# (así Docker puede cachear este paso si no cambia el package.json)
COPY package*.json ./

# Instalamos las dependencias
RUN npm install

# Copiamos el resto del código fuente
COPY . .

# Construimos la app para producción → genera la carpeta /dist
RUN npm run build


# ── ETAPA 2: Servir la app ─────────────────────────────────────────────────
# Usamos una imagen de Nginx ligera para servir los ficheros estáticos
FROM nginx:alpine

# Copiamos el resultado del build (la carpeta /dist) al directorio
# desde donde Nginx sirve los ficheros
COPY --from=build /app/dist /usr/share/nginx/html

# Indicamos que el contenedor usará el puerto 80
EXPOSE 80

# Arrancamos Nginx
CMD ["nginx", "-g", "daemon off;"]
```

### 4. Crear el `.dockerignore`

Igual que `.gitignore`, este fichero le dice a Docker qué carpetas no debe copiar dentro del contenedor. Crea `.dockerignore` en la raíz:

```
node_modules
dist
.git
```

> Sin este fichero, Docker copiaría la carpeta `node_modules` entera dentro del contenedor (que puede tener miles de ficheros), haciendo el proceso muy lento.

### 5. Construir la imagen

Abre la terminal en la raíz del proyecto y ejecuta:

```bash
docker build -t mi-app-docker .
```

- `docker build` → construye la imagen
- `-t mi-app-docker` → le da el nombre `mi-app-docker`
- `.` → el Dockerfile está en el directorio actual

Verás cómo Docker va ejecutando cada línea del Dockerfile paso a paso. Al terminar, ejecuta:

```bash
docker images
```

Deberías ver tu imagen en la lista:

```
REPOSITORY       TAG       IMAGE ID       SIZE
mi-app-docker    latest    abc123def456   50MB
```

### 6. Ejecutar el contenedor

```bash
docker run -d -p 8080:80 mi-app-docker
```

- `docker run` → crea y arranca un contenedor
- `-d` → en segundo plano (no bloquea la terminal)
- `-p 8080:80` → conecta el puerto **8080 de tu máquina** con el puerto **80 del contenedor** (donde escucha Nginx)
- `mi-app-docker` → el nombre de la imagen que queremos usar

### 7. Ver la app en el navegador

Abre el navegador y ve a:

```
http://localhost:8080
```

¡Tu app React está corriendo dentro de Docker! 🎉

### 8. Verificar que el contenedor está corriendo

```bash
docker ps
```

Verás algo como:

```
CONTAINER ID   IMAGE            PORTS                  STATUS
f3a1b2c3d4e5   mi-app-docker    0.0.0.0:8080->80/tcp   Up 2 minutes
```

### 9. Parar y limpiar

```bash
# Parar el contenedor (usa el ID que aparece en docker ps)
docker stop f3a1b2c3d4e5

# Eliminar el contenedor
docker rm f3a1b2c3d4e5

# Eliminar la imagen si ya no la necesitas
docker rmi mi-app-docker
```

---

## Resumen del flujo completo

```
1. Escribe el Dockerfile
2. docker build -t mi-app-docker .   → crea la imagen
3. docker run -d -p 8080:80 mi-app-docker  → arranca el contenedor
4. Abre http://localhost:8080         → tu app funciona
5. docker stop <id>                   → para el contenedor
```

## Estructura final del proyecto

```
mi-app-docker/
├── src/
├── public/
├── package.json
├── vite.config.js
├── Dockerfile          ← nuevo
└── .dockerignore       ← nuevo
```

---

## ¿Por qué es útil esto?

- Cualquier persona con Docker puede ejecutar tu app **sin instalar Node, ni npm, ni nada**
- Funciona igual en Windows, Mac y Linux
- Es la base para desplegar en servicios cloud como AWS, Azure o Google Cloud
- Es una habilidad muy demandada en el mercado laboral

---

## Compartir tu imagen con un compañero

Aquí es donde se ve la magia de Docker: con un solo fichero tu compañero tiene todo listo para ejecutar tu app, sin instalar nada, sin clonar el repo, sin hacer `npm install`.

### Exportar tu imagen a un fichero

```bash
docker save -o mi-app-docker.tar mi-app-docker
```

Esto genera un fichero `mi-app-docker.tar` que puedes pasar por USB, por la red local, o por donde quieras.

### Tu compañero carga la imagen

```bash
docker load -i mi-app-docker.tar
```

### Tu compañero ejecuta tu app

```bash
docker run -d -p 8080:80 mi-app-docker
```

Y ya puede ver tu app en `http://localhost:8080`. **Sin Node, sin npm, sin nada más.**

---

## Prueba una imagen ya hecha antes de empezar

Antes de construir la tuya propia, prueba esta imagen pública de demostración. Es una app web real que muestra información del contenedor en el que corre:

```bash
docker run -d -p 8080:80 nginxdemos/hello
```

Abre el navegador en `http://localhost:8080` y verás una página con el nombre del servidor, la IP del contenedor y los detalles de la petición.

Lo interesante es que si cada compañero la ejecuta, verá datos diferentes (distinta IP de contenedor, distinto hostname) aunque sea exactamente la misma imagen. Eso es Docker: misma imagen, contenedores independientes.

Para pararla:

```bash
docker stop $(docker ps -q)
```