# JavaScript comentarios y conversiones de tipos simples

## Comentarios

Los comentarios en Javascipt se colocan como se puede ver en el siguiente ejemplo:

```JavaScript
// Cometario de linea
/*
        Comentario de bloque
    */
```

## Ejemplo con conversión de tipos simple:

Durante los ejercicios del día de hoy vas a necesitar hacer coversiones de tipos entre cadena de caracteres y números enteros o rales.

Ejemplo:

**index.html:**

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta http-equiv="X-UA-Compatible" content="IE=edge" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Document</title>
  </head>
  <body>
    <script src="./script.js"></script>
  </body>
</html>
```

**script.js:**

```JavaScript
var n = window.prompt("Inserta un número entero: ");
alert(n + n + 2);
n = parseInt(n);
alert(n + n + 2);
var n2 = window.prompt("Inserta un número real: ");
alert(n2 + n2 + 2);
n2 = parseFloat(n2);
alert(n2 + n2 + 2);
```

[MÁS_INFORMACIÓN_PARSEINT](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/parseInt)

[MÁS_INFORMACIÓN_PARSEFLOAT](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/parseFloat)
