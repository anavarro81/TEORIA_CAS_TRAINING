# Arrancar app super héroes con simulación de login

## Paso 1: Clona en el mismo directorio los dos repositorios

[Back](https://github.com/daviniadelarosa/Back_practico_MOD3)

[Front](https://github.com/daviniadelarosa/Front_practico_MOD3)

## Paso 2: Abre el directorio que contiene a los dos, Back y Front e instala dependencias, no olvides que tienes que entrar en los dos directorios

- Divide la terminal del code en dos y en la primera haz lo siguiente

```sh
cd Back_practico_MOD3
npm i
```
- En la segunda, lo análogo para el Front: 

```sh
cd Front_practico_MOD3
npm i
```
## Paso 3: Arranca primero el Back y luego el Front

- En ambas terminales, ejecuta: 

```sh
npm run dev
```

- Ahora en el navegador puedes ir a localhost en el puerto 5173 y ver la app funcionando desde el Front, con peticiones al Back en localhost en el puerto 3001

## Puedes realizar pruebas del Back con Postman

[Postman](https://www.postman.com/downloads/)

Recuerda ajustar el tipo de petición, POST o GET, pasar la información por query, params (GET) o body (POST) e incluso puedes bucar como colocar el token en el Header para que el middleware te deje pasar las peticiones con validación.

Aquí puedes ver un ejemplo de configuración de cabecera en Postman

[Ejemplo](https://www.tutorialesprogramacionya.com/herramientas/postman/tema4.html)