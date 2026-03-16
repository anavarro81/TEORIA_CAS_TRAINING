# Ejercicios Análisis del problema resueltos: 

## 1. Realiza un análisis del problema de un software que permita sumar o restar (una sola opción por ejecución) números enteros.

- Solución: 

**Entradas:** Dos números enteros (suponemos que son dos por ejecución), la opción si es suma o resta.

**Salidas:** El resultado de la suma o resta por pantalla 

**Variables:** n1 de tipo entero, n2 de tipo entero y op de tipo carácter para almacenar "+" o "-" (no es necesario almacenar el resultado en ninguna variable, porque el programa termina con mostrar el resultadode la operación)

**Constantes:** En este caso no hay, salvo que queramos, que es una opción, pero innecesaria en este programa tan simple, guardar como constantes el "+" y el "-"

Si estuvieran sería algo como lo siguiente: 

```js
const SUMA = "+"; 
const RESTA = "-";
```

## 2. Realiza un análisis del problema de un software que permita sumar y restar (ambas opciones por ejecución) números enteros.

- Solución: 

**Entradas:** Dos números enteros (suponemos que son dos por ejecución)

**Salidas:** El resultado de la suma y de la resta por pantalla

**Variables:** n1 de tipo entero y n2 de tipo entero  (no es necesario almacenar el resultado en ninguna variable, porque el programa termina con mostrar el resultadode la operación)

**Constantes:** En este caso no hay, ya que lo que se suma y resta son números elegidos por el usuario y cambian

## 3. Realiza un análisis del problema de un software que permita contar las cantidad de veces que aparece la letra a en una frase solicitada al usuario

**Entradas:** Una frase

**Salidas:** Un número natural (entero positivo incluyendo el 0) que representa el número de veces que aparece la letra "a" en la frase indicada por el usuario

**Variables:** frase de tipo cadena de caracteres (string) y cont de tipo entero inicializada a 0

**Constantes:** La letra que buscamos que es siempre la misma (pasa como en el ejercicio 1, no es obligatorio porque es un programa muy pequeño).

Si elegimos incluirla queda: 

```js
const LETRA_BUSCAR = 'a';
```

## 4. Realiza un análisis del problema de un software que permita indcar si un número entero es par o impar.

**Entradas:** Un número

**Salidas:** Podemos elegir entre una frase que indique si el número es par o impar (lo más lógico para el usuario) o un verdadero o falso (esto depende de la utilidad del programa, pero en este contexto, yo elegiría la frase)

**Variables:** n de tipo entero

**Constantes:** En este caso yo no pondría ninguna

## 5. Realiza un análisis del problema de un software que permita obtener el número de cifras que contiene un número entero

**Entradas:** Un número

**Salidas:** Un número natural (entero positivo incluyendo el 0) que representa el número de cifras que contiene el número indicado por el usuario.

**Variables:** n de tipo entero y cont de tipo entero inicializado a 0

**Constantes:** En este caso yo no pondría ninguna

## 6. Realiza un análisis del problema de un software que permita validar a un usuario con su contraseña, ofreciéndole N intentos (N es un número entre 1 y 5 y se le asigna a cada usuario aleatoriamente). Si falla sus intentos, debe esperar entre 5 y 20 minutos (también se decide de forma aleatoria)

**Entradas:** user y pass

**Salidas:** 1 frase  para el acierto, 1 frase para los fallos, 1 frase para indicar los intentos (se puede incluir en los fallos) y 1 frase para indicar la espera

**Variables:** user y pass de tipo cadena (string), faultCounter de tipo entero (inicializado a 0 para contar los fallos), waitingTime de tipo entero (si el usuario tiene que esperar)

**Constantes:** CORRECT_USER para el usuario correcto, CORRECT_PASS para el pass correcto, MIN_ATTEMPTS para el mínimo de intentos, MAX_ATTEMPTS para el máximo de intentos, MIN_WAIT para los minutos mínimos de espera y MAX_WAT para los máximos.

Lo vemos en JS: 

```js
const CORRECT_USER = "admin"; //Ejemplo
const CORRECT_PASS = "admin"; //Ejemplo
const MIN_ATTEMPTS = 1; 
const MAX_ATTEMPTS = 5; 
const MIN_WAIT = 5; 
const MAX_WAIT = 20; //Ejemplo
```