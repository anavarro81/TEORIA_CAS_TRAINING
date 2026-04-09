# Formas Alternativas de Condicional Simple

## Operador Ternario (?)
Este operador representa un "if else comprimido". 

Sintaxis: 

```Javascript 

    condición ? codigoTrue : codigoFalse

```

La mejor manera de verlo es con ejemplos: 

```Javascript

    let n = 0;
    n == 7 ? alert("Es igual a 7"):alert("No es igual a 7");

    let stop = false;
    let edad = 15;
    while (!stop){
        edad < 18 ? (alert("Tienes "+edad),edad++): (alert("Ya eres mayor de edad"),stop=true)
    }

```

## else if 
Hasta ahora hemos anidado los if en los else cuado queremos encadenar condiciones, pero hay otro modo de tratar los else que contienen  un if; este modo nos recuerda a los switch.

Veamos un ejemplo: 

```Javascript

    let n = parseInt(prompt("Inserta un número"));

    if(n % 2 == 0){
        alert("Es múltiplo de 2");

    }else if(n % 3 == 0){
        alert("Es múltiplo de 3");
    }else{
        alert("No es múltiplo de 2 ni de 3 ");
    }

```
