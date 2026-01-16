# Introducción

Vamos a comenzar con los primeros pasos de la programación Front, para ello necesitamos un entorno de desarrollo o IDE.

A continuación vamos a empezar a habar de HTML, siempre con ejercicios prácticos.

## Entorno de desarrollo (IDE)

Un entorno de desarrollo o IDE es una aplicación informática que proporciona servicios integrales para facilitarle al desarrollador o programador el desarrollo de software.

Normalmente, un IDE consiste en un editor de código fuente, herramientas de construcción automáticas, un depurador, una consola y herramientas de ejecución directa. La mayoría de los IDE tienen además auto-completado inteligente de código. Algunos IDE contienen un compilador, un intérprete, o ambos.

## Lenguaje de programación

Un lenguaje de programación es un lenguaje formal (o artificial, es decir, un lenguaje con reglas gramaticales bien definidas) que le proporciona a una persona, en este caso el programador, la capacidad de escribir (o programar) una serie de instrucciones o secuencias de órdenes en forma de algoritmos con el fin de controlar el comportamiento físico o lógico de un sistema informático, de manera que se puedan obtener diversas clases de datos o ejecutar determinadas tareas. A todo este conjunto de órdenes escritas mediante un lenguaje de programación se le denomina programa informático.

Debemos entender que el proceso de creación de estos lenguajes, igual que sucede con los lenguajes para comunicarnos, también dispone de tres planos:

1. Léxico
2. Sintáctico
3. Semántico

## Lenguajes compilados

Entre el código que escribimos y la ejcución de nuestro programa hay un programa que debemos instalar llamado compilador que genera un archivo binario ejecutable.

El compilador pasa por tres fases (planos comentados en el apartado anterior), comprueba:

1. Analizador léxico: Comprueba que los símbolos que usamos están permitidos.
2. Analizador sintáctico: Comprueba que las sentencias de código están correctamente construidas.
3. Analizador semántico: Comprueba la coherencia de nuestro código.

Un ejemplo de lenguaje compilado es Typescript (aunque este lenguaje es algo peculiar, ya que el compilador, traduce a javascript y no a ejecutable binario) y otros ejemplos pueden ser Java o C.

El proceso de compilar es como el de traducir un libro de un idioma a otro.

## Lenguajes interpretados

En este caso, en lugar de tener un compilador, disponemos de un programa que interpreta (y hace pasar por las tres fases) a nuestro código y lo ejecuta línea a línea.

Un ejemplo de lenguaje interpretado es HTML o Javascript.

En este caso, un ejemplo del día a día sería el de un intérprete simultáneo y cabe destacar que podemos tener un programa de 1000 líneas y que se ejecuten 500 sin problema, el error puede venir en cualquier momento, ya que vamos línea a línea.

## Visual Studio Code

![img](../../assets/clase1/vscode.png)

🔗 [INSTALADOR](https://code.visualstudio.com/)

[INSTALACION](https://www.jccsystem.com/blog/visual-studio-code/)

### Características

- Multiplataforma
- Buena interfaz de usuario
- Amplio catálogo de extensiones
- Gratuito y de código abierto, desarrollado por Microsoft
- En constante desarrollo
- Dispone de terminal integrada (permite la ejecución de comandos sin necesidad de ir a otra ventana)
- Proceso de instalación muy sencillo
- Uso y configuración muy sencillos
- Compatibilidad con control de versiones (Git)
- Compatibilidad con desarrollo colaborativo
- Limitaciones a nivel de documentación y de soporte
- No es del todo eficiente para algunos lenguajes como Python y C#
- Algo lento en ocasiones en el arranque y con ficheros grandes (2000 o más líneas)

### Atajos

[ALGUNOS](https://filisantillan.com/blog/vscode-atajos/)

[MÁS](https://carontestudio.com/blog/atajos-de-teclado-en-visual-studio-code/)

# Tu Navegador

### 🔗 [Google Chrome](https://www.google.com/intl/es/chrome/?brand=CHBD&gclid=CjwKCAjwvuGJBhB1EiwACU1AiYhlTA-DvtPW_vHNAQJ_USqJepIwQha5YMz9enoGq_iOLcGEFTJ_zhoCw6kQAvD_BwE&gclsrc=aw.ds)

<br>

### Extensiones VS Code

- 🔗 [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)
- 🔗 [Live Share](https://marketplace.visualstudio.com/items?itemName=MS-vsliveshare.vsliveshare)

[VIDEO_LIVE_SHARE](https://www.youtube.com/watch?v=gHEnHbXnEM8)

<br>

### 🔗 [Cuenta en GitHub](https://github.com/)

# Ejercicios

1. Crea un fichero nuevo llamado primerfichero.txt en VS Code
2. Haz una prueba con un compañero de manera que tu compañero pueda verlo y cambiarlo usando Live Share
3. Crea un repositorio en GitHub, clona el repositorio, haz cambios y súbelos
