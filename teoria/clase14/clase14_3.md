
# Taller de Git y GitHub

## Ramas

La funcionalidad de las **ramas** de Git te permite crear nuevas ramas de un proyecto para probar ideas, aislar nuevas características, o experimentar sin impactar al proyecto principal.


Al crear una rama ***branch***, se hace una versión idéntica a la rama origen *(nuestra posición actual)*. Se podrá crear/modificar/quitar código sin dañar la rama ***main***. Es muy importante saber en qué rama nos encontramos, para no llevarnos sustos cuando fusionemos ramas.

![Ramas](../../assets/clase14/git1.png)

En un proyecto en equipo se reparten tareas, donde cada uno creará sus propias funciones, nav, páginas, backend, frontend, etc. Para incluir los datos actualizados a la rama principal, hay que fusionar (merge) los cambios realizados. Habrá que revisar y comprobar si hay o no conflictos con los códigos de los compañeros.

![Ramas](../../assets/clase14/git2.png)

* * * 

# COMANDOS GIT 

### git branch
**Ver** ramas
```git
 git branch 
```
![Ver Ramas](../../assets/clase14/git3.png)

### git branch nombre_de_rama
 
Para **crear** rama desde la rama en la que te encuentras
```git
 git branch nombre_de_rama
```
![Crear Ramas](../../assets/clase14/git4.png)
 ### git checkout
Para **cambiar/moverse** a otra rama

```git
 git checkout nombre_de_rama
```
![Moverme a la Rama](../../assets/clase14/git5.png)

 ### git checkout -b
**Crear y cambiar** de rama 

```git
 git checkout -b nombre_de_rama
```
![Crear y moverme a la Rama](../../assets/clase14/git6.png)

 ### git branch -d
 **Borrar** Rama

 ```git
 git branch -d nombre_de_rama
 ```
![Ver Ramas](../../assets/clase14/git7.png)
### git log
Ver **commits** 
```git
 git log
```
![Ver info](../../assets/clase14/git8.png)


### git status
Ver **cambios/estado** de repositorio local. Se mostrará si se han modificado o no los archivos del repositorio local 
```git
 git status
```
![Ver los archivos que se preparan para el commit](../../assets/clase14/git9.png)
### git commit -m 
**Hacer comentarios** de los cambios
```git
 git commit -m "comentario_en_cuestión"
```

### git reset y revert
**Volver a commits anteriores**

1. Restablece el commit anterior localmente:

```git
 git reset --hard HEAD~1
```
Este comando deshace el último commit y restablece tu repositorio al estado del commit anterior. Si deseas retroceder más commits, reemplaza el 1 con el número de commits que quieres deshacer.

2. Fuerza el push a GitHub para actualizar el repositorio remoto:

```git
git push --force origin <nombre-de-la-rama>
```
Este comando sobrescribe el historial en GitHub con tu versión local.

Es importante tener en cuenta que el uso de git reset --hard y git push --force puede ser peligroso, ya que elimina commits y puede afectar a otros colaboradores. Asegúrate de que es seguro realizar estas acciones en tu proyecto específico.

Alternativamente, si prefieres un método más seguro que no altere el historial de commits, puedes usar git revert:

```git
git revert HEAD
git push origin <nombre-de-la-rama>
```

Este método crea un nuevo commit que deshace los cambios del commit anterior, manteniendo un historial completo


### git push 

**Subir cambios** a Github

1. Sube los cambios en local a Github

```git
 git push 
```
2. Sube los cambios en local a Github cuando **no existe** rama previa en GitHub
 
```git
 git push origin rama_creada_en_local
```

### git fetch 
Es el comando que le dice a tu git local que recupere la última información de los metadatos del original (aunque no hace ninguna transferencia de archivos). Es más bien como comprobar si hay algún cambio disponible

1. Puedes usar git fetch para saber los cambios hechos en el repo/rama remoto desde tu último pull. Esto es útil para permitir la comprobación antes de hacer un pull real, lo que podría cambiar los archivos en tu rama actual y en la copia de trabajo (y potencialmente perder tus cambios, etc...)

```git
 git fetch rama_remota
```
* * * 

### git merge
Sirve para **unir los cambios** de una rama a otra rama. Para ello primero vamos a la rama que va a recibir los nuevos cambios y después decimos de que rama queremos traernos dichos cambios.

```git
 git merge rama_secundaria
```

### git pull
Descarga los archivos con sus modificaciones originales que se encuentran en el repositorio remoto a local.

```git
 git pull
```

![Traer la repo y guardar cambios](../../assets/clase14/git10.png)

![img](../../assets/clase14/git11.jpg)

***AÑADIR COLABORADOR A TU REPOSITORIO***
 
![AÑADIR COLABORADOR A TU COMPAÑERO - ESQUEMA](../../assets/clase14/git13.jpg  "taller de git")

***VISUALIZAR LAS RAMAS QUE CONTIENE NUESTRO REPOSITORIO***

![ESTRUCTURA RAMAS GIT](../../assets/clase14/git12.png  "taller de git")
 
***CREAR PULLREQUEST***

![TALLER DE GIT](../../assets/clase14/git14.png "taller de git")

Un pull request (PR) en GitHub es una funcionalidad que permite a los desarrolladores solicitar la revisión y aprobación de cambios antes de integrarlos en la rama principal de un proyecto13. Sirve para varios propósitos importantes:

1. Colaboración: Es una herramienta de comunicación en el desarrollo que facilita la colaboración entre miembros del equipo2. Permite a los desarrolladores explicar su trabajo y recibir feedback.

2. Control de calidad: Ayuda a prevenir errores y problemas potenciales antes de que los cambios se fusionen con la rama principal1. Otros miembros del equipo pueden revisar, comentar y aprobar los cambios propuestos.

3. Integración de cambios: Es una propuesta para fusionar un conjunto de cambios de una rama a otra. Muestra las diferencias (diffs) entre el contenido de la rama fuente y la rama objetivo.

4. Contribución a proyectos: Facilita la contribución a proyectos de código abierto o grupales, permitiendo a cualquier desarrollador proponer cambios al propietario de un repositorio36.

5. Discusión y mejora del código: Ofrece una vía para la comunicación abierta, permitiendo a los miembros del equipo analizar los cambios y hacer recomendaciones para mejoras.

* * * 
***FUSIONAR RAMAS***

![TALLER DE GIT](../../assets/clase14/git15.png "taller de git")



* * * 
## EJERCICIOS

Cogiendo la referencia de la imagen que aparece encima de **Ejercicios** realizar la siguiente actividad junto con tu compañer@.

1. Crea un repositorio con tu compañer@ y añadel@ como colaborador a tu repositorio para que pueda hacer modificaciones en él


 

2. Crear un archivo **index.html** que será el archivo de nuestra estructura base o principal de nuestro proyecto.Todo esto tiene que crearse en la rama de desarrollo que le pondremos de nombre **develop**

```html 
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>EJERCICIO RAMAS GIT</title>
</head>
<body>
     <h1>EJERCICIO RAMAS GIT</h1>
</body>
</html>

``` 
3. Hay que crear 2 ramas **nav** y **footer**. Uno de vosotros tiene que crearse la rama **nav** y hacer modificaciones en esa rama y el otro lo mismo con la rama **footer**
4. Añadir estilo css sobre la etiqueta **body**.
Uno de vosotros usar el siguiente estilo :
```css
body{
  background: yellow;
  color :black

}


```
y otro el siguiente estilo :
```css
body{
  background: black;
  color :red

}

```

5. Una vez que hayais agregado los estilos y creado las ramas con sus correspondientes cambios hay que unir estos cambios con la rama de desarrollo **develop**.Una vez concluido y hayais resuelto todos los conflictos que puedan aparecer al unir las ramas descargar en local los cambios de la rama ***develop***.


## AYUDA: 
**CLONAR UNA RAMA CONCRETA:**

```
git clone -b <nombre-de-la-rama> --single-branch <url-del-repositorio>

```