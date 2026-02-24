# Fundamentos de programación

## Fases del desarrollo de un software

Las fases, por las que debe pasar todo proyecto de desarrollo, son las siguientes:

- Análisis del problema
- Diseño de la solución
- Codificación
- Pruebas
- Producción
- Mantenimiento

### Análisis del problema:

En esta fase el trabajo que hay que realizar es el de entendimiento del problema, que queremos resolver con la aplicación, desde todos los posibles ángulos.

En ella debemos tener claras las siguientes cuestiones:

- Entradas que necesita o puede recibir la aplicación
- Salidas que debe producir en todas las posibilidades de que disponga.

Debemos hacer análisis separado por módulos de nuestra aplicación, si se trata de un software con dimensión o número de opciones que haga necesaria su división.

La pregunta que debemos responder, lo más detalladamente posible, es: **¿Qué problema completo debe resolver ésta aplicación o módulo de la aplicación?**

### Diseño de la solución

En este punto ya tenemos claro el problema que queremos solucionar y ahora es el momento de diseñar una solución que se adapte al mismo.

Para esto debemos conocer algunos conceptos:

- Patrones de diseño (o también llamados patrones de software): Técnicas, pautas y reglas para resolver problemas de desarrollo de Software (es indispensable tener conocimientos en éste ámbito si se desea trabajar como Arquitecto de software o Ingeniero de Software). Algunos ejemplos son “Modelo Vista Controlador” (MVC), Fábrica Abstracta, Observador…etc

- Algoritmo: Ya lo hemos definido anteriormente, se trata de los pasos para resolver un problema. Es una herramienta de diseño muy detallada y de bajo nivel o poco nivel de abstracción.

- Diagramas de diseño: Diagramas que describen el funcionamiento del futuro software.

La pregunta que debemos responder en este caso es: **¿Cómo voy a resolver el problema planteado?**

### Codificación

El nombre de esta fase es muy descriptivo. Consiste en codificar la solución al problema que nos han propuesto.

Cabe destacar que se debe usar como base el diseño realizado y seguirlo y que se deben elegir tanto un programador o programadores con la experiencia necesaria, como un lenguaje que nos permita llelet a cabo la labor correctamente.

### Pruebas

Una vez codificado y si hemos sido fieles al diseño, es el momento de probar el software, es recomendable diseñar una batería de pruebas y que las realice una persona que no lo haya desarrollado.

Debemos tener un registro de los errores para revisar la codificación y el diseño en caso necesario, si no ha ido todo como esperamos.

Una buena fase de pruebas conlleva experiencia y se debe invertir tiempo.

### Producción

Una vez tenemos una versión correcta de nuestra aplicación, se pasa a producción, es decir, se instala o se pone disponible desde un servidor y se permite su uso.

### Mantenimiento

En este punto, se deben arreglar problemas que vayan detectando los usuarios y mejorando tanto a nivel técnico, estético, en accesibilidad, usabilidad y funcionalidad.
Un buen diseño y una buena codificación ayuda a esta fase.

### Ejercicios:

1. Realiza un análisis del problema de un software que permita sumar o restar (una sóla opción por ejecución) números enteros.
2. Realiza un análisis del problema de un software que permita sumar y restar (ambas opciones por ejecución) números enteros.
3. Realiza un análisis del problema de un software que permita contar las cantidad de veces que aparece la letra a en una frase solicitada al usuario
4. Realiza un análisis del problema de un software que permita indcar si un número entero es par o impar.
5. Realiza un análisis del problema de un software que permita obtener el número de cifras que contiene un número entero
6. Realiza un análisis del problema de un software que permita validar a un usuario con su contraseña, ofreciéndole N intentos (N es un número entre 1 y 5 y se le asigna a cada usuario aleatoriamente). Si falla sus intentos, debe esperar entre 5 y 20 minutos (también se decide de forma aleatoria)

## Tipos de datos

Antes de continuar debemos definir el concepto de tipo de dato. Hay que tener en cuenta que cada dato que almacenamos en memoria, tanto si es volátil (RAM), como si es persistente (disco) ocupa un espacio. El espacio que ocupa la información depende del tipo de dato al que pertenece, si necesitamos guardar más información el espacio de memoria, como es lógico debe ser mayor.

En ese sentido, hay una relación directa entre el tipo de dato y el tamaño del espacio de memoria para albergar ese dato.

Lo que define un tipo de dato es un rango de valores que puede tomar, ya que por la manera en la que se estructura la memoria, cada dato ocupará una cantidad de bytes y por tanto se podrá representar un rango concreto como máximo.

Tipos de datos básicos o primitivos:

- Booleanos: representación de verdadero o falso (puede ser un bit 0 o 1, false o true, F, T…o lo que el lenguaje haya definido), se usan para condiciones o valores lógicos.
- Caracteres: Números, letras o símbolos.
- Números enteros (pueden o no incluir negativos)
- Número reales (con decimales y pueden o no incluir negativos).

Se han expuesto por orden de ocupación de espacio de memoria (en orden creciente) y cada lenguaje tiene subtipos o letiantes Las cadenas de caracteres, es decir, las frases o conjuntos de caracteres (contraseñas por ejemplo), no se consideran tipos de datos básicos.

## Tablas de verdad AND, OR y NOT

![img](../../assets/clase9/AND_OR_NOT.png)

## variables

Este es un concepto general de programación. Se usan para almacenar valores o resultados, pueden ser de cualquier tipo de datos y lo novedoso es que les puede poner un nombre.

A más bajo nivel, es un hueco en memoria volátil (RAM), que tiene un tamaño asociado a su tipo, como ya hemos comentado, y que permite almacenar valores.

Ejemplo en JavaScript:

```JavaScript
let n = 9; //usada para variables globales
let n2 = 8; //usada para variables locales

let a = true; //Booleano
let c = "a"; //Caracter
let n3 = 7; //Entero
let n4 = 6.78; //Real
```

[let](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/let)

[LET](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/let)

## Constantes

Se trata del mismo concepto de letiable, pero la idea es que el valor que contiene no se va a cambiar durante todo el tiempo que dura la ejecución de tu programa.

```JavaScript
const PI = 3.1416;
```

[CONST](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Statements/let)

## Estructuras de datos

Se trata de una forma particular de organizar datos y ubicarlos en memoria durante la ejecución de una aplicación para resolver de manera más eficiente un problema.

Hay diversas estructuras de datos y cada una de ellas es idónea para un problema específico.

Veamos algunos ejemplos:

- Array o vector
- Cadena de caracteres
- Array bidimensional o matriz
- Lista
- Pila
- Cola
- Árbol
- Grafo
- Diccionario
- Registro o estructura
- Clase

La definición de “Clase” es uno de los conceptos más importantes de Programación Orientada a Objetos, por lo que vamos a dejarla pendiente.

Veamos los arrays:

## Arrays de una dimensión

Se trata de un conjunto de elementos consecutivos en memoria, con tamaño fijo, todos del mismo tipo y con un nombre común. A cada elementos accedemos por posición.

Veamos un ejemplo en JavaScript:

```JavaScript
let frutas = ["Manzana", "Banana"];
console.log(frutas); // Manzana y Banana
console.log(frutas.length); // 2
let primero = frutas[0]; // Manzana
let ultimo = frutas[frutas.length - 1]; // Banana
let nuevaLongitud = frutas.push("Naranja"); // Añade "Naranja" al final
// ["Manzana", "Banana", "Naranja"]
ultimo = frutas.pop(); // Elimina "Naranja" del final
// ["Manzana", "Banana"]
```

## Cadenas de caracteres

Se trata de elementos que almacenan más un caracter, la disposición de los mismos es un array, pero por su uso tan habitual, dispone de un tratamiento especial.

Ejemplo:

```JavaScript
let frase = "Hola Mundo!";
alert(frase);
```

### Ejercicios

1. Realiza una página en HTML, que disponga de dos botones, uno de ellos tendrá el texto "Saludar" y al pulsarlo nos indicará "Hola!!"; el segundo tendrá el texto "Despedir", al pulsarlo nos dirá "Adiós!!". Para dar funcionalidad a los botones debes usar JavaScript.

2. Realiza una página en HTML, que disponga de dos botones, uno de ellos tendrá el texto "Añadir" y al pulsarlo insertará una fruta nueva en el array de frutas de nuestro ejemplo y le mostratá el array al usuario; el otro tendrá el texto "Borrar" y eliminará la última fruta del array.
