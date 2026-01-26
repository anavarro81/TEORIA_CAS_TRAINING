# Rutas

En informática, una ruta (path, en inglés) es la forma de referenciar un archivo informático o directorio en un sistema de archivos de un sistema operativo determinado.

Una ruta señala la localización exacta de un archivo o directorio mediante una cadena de caracteres concreta. Esta puede ser de diversas formas dependiendo del sistema operativo y del sistema de archivos en cuestión. En líneas generales se compondrá de los nombres de los directorios que conforman el camino hasta el archivo o directorio a lo largo del árbol de directorios, y finalmente estará el nombre del archivo o directorio que se quiere referenciar. Estos nombres estarán separados por un carácter delimitador que usualmente será la barra invertida (\) en sistemas operativos MS-DOS y Windows (de Microsoft) o la barra (/) en sistemas UNIX o Linux.

## Ruta absoluta

Ruta completa desde la raíz del árbol de directorios **C:\\** usualmente en MS-DOS y Windows o **/** en UNIX o Linux.

Ejemplos de rutas absolutas:

```
    D:\NOVIEMBRE21\fs_ft_nov_21\teoria

    /home/willy/notas

    /usr/bin

```

## Ruta relativa

Una ruta relativa es aquella que marca el camino respecto al directorio en el que nos encontramos. Pare ello disponemos de dos herramientas:

1. . -> Referencia al directorio actual
2. .. -> Referencia al directorio anterior o contenedor

```
    ../proyecto/ejercicio-web-personal.md

    ./foto.png

```

### Ejercicios

La mejor manera de ver esto es con ejercicios. Partiendo del diagrama de directorios y ficheros siguiente:

![img](../../assets/clase3/directorios.png)

1. Estando en B acceder a b.txt usando ruta relativa
2. Estando en C acceder a F usando ruta absoluta
3. Estando en F acceder a A usando ruta relativa
4. Estando en D acceder a c.txt usando ruta absoluta
5. Estando en C acceder a a.txt usando ruta abosulta
6. Estando en C acceder a a.txt usando ruta relativa
7. Estabdo en E acceder a E usando ruta absoluta
8. Estabdo en E acceder a E usando ruta relativa
9. Estabdo en E acceder a D usando ruta relativa
10. Estabdo en E acceder a F usando ruta relativa
11. Estabdo en E acceder a F usando ruta absoluta

## Enlaces en HTML

La forma más básica de enlazar páginas entre ellas es por medio de la etiqueta **a**. En el siguiente enlace puedes ver ejemplos de valores que puede tener href:

[EJEMPLOS_HREF](https://www.w3schools.com/tags/att_a_href.asp)

Otra forma de enlazar scripts de Javascript por ejemplo u hojas de estilos en CSS es por medio de las etiquetas **script** y **link** que ya veremos más adelante en los apartados corespondientes.
