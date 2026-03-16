# Examen Práctico MOD 1

[Enunciado](../../../assets/examen/mod1/MOD1_practico.pdf)

## Solución Ejercicio 1

### CSS

```css
/* ===========================
   RESET BÁSICO: Usamos el selector universal porque las propiedades que le ponemos y sus valores afectan a toda la página
   =========================== */
* {
    margin: 0; /*Quitamos margen por defecto*/
    padding: 0; /*Quitamos relleno por defecto*/
    box-sizing: border-box; /*Útil para inputs: Decimos que todos los elementos con margen, borde y padding quepan dentro de las cajas*/

    /*
    Si ponemos a un elemento 200px: 
        
        content-box (por defecto):
        ┌─ border (2px) ───────────────────────┐
        │ ┌─ padding (20px) ─────────────────┐ │
        │ │ ┌─ contenido (200px) ─────────┐  │ │
        │ │ │                             │  │ │
        │ │ └─────────────────────────────┘  │ │
        │ └──────────────────────────────────┘ │
        └──────────────────────────────────────┘
        Ancho real = 200 + 20 + 20 + 2 + 2 = 244px


        border-box:
        ┌─ 200px en total ────────────────────┐
        │ border + padding + contenido        │
        │ Todo cabe dentro de los 200px       │
        └─────────────────────────────────────┘
        Ancho real = 200px (siempre)
            
    */
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #f5f5f5;
    color: #333;
    line-height: 1.6; /*Para el alto de las líneas*/
    padding: 40px 20px;/*Top/Bottom Right/Left*/
}

/* ===========================
   Contenedor de todos los elementos
   =========================== */
.contenedor-principal {
    max-width: 750px;/*Se adapta si la pantalla es pequeña*/
    margin: 0 auto;
    background-color: #fff;
    border-radius: 12px;
    padding: 40px;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

/* ===========================
   CABECERA
   =========================== */
.cabecera {
    text-align: center;
    margin-bottom: 25px;
}

.logo {/*Nombre academia azul*/
    color: #2563eb;
    font-size: 18px;
    font-weight: bold;
    margin-bottom: 5px;
}

.cabecera h1 {/*Formulario de inscripción*/
    font-size: 28px;
    margin-bottom: 5px;
}

.subtitulo {/*Rellena todos los campos obligatorios para completar tu matrícula*/
    color: #666;
    font-size: 14px;
}

/* ===========================
   AVISO CAMPOS OBLIGATORIOS
   =========================== */
.aviso { /*Aviso completo - div*/
    background-color: #eff6ff;
    border: 1px solid #bfdbfe;
    border-radius: 8px;
    padding: 12px 16px;
    font-size: 14px;
    color: #1e40af;
    margin-bottom: 25px;
}

.aviso-icono {/*i del aviso*/
    display: inline-block;
    background-color: #2563eb;
    color: #fff;
    width: 20px;
    height: 20px;
    text-align: center;
    line-height: 20px;
    border-radius: 4px;
    font-size: 12px;
    margin-right: 8px;
}

/* ===========================
   PASOS 
   =========================== */
.pasos {
    display: flex;
    justify-content: space-between;
    margin-bottom: 30px;
}

.paso {
    text-align: center;
    flex: 1;/*Reparte el espacio a partes iguales con tus hermanos. Para los círculos de los pasos del 1 al 4, vamos por el 2*/

    /*
    
    Sin flex: 1 (cada campo ocupa solo lo que necesita su contenido):
    ┌──────────────────────────────────────────────────┐
    │ ┌─Nombre──┐  ┌─Apellidos──┐                      │
    │ └─────────┘  └────────────┘  (sobra espacio)     │
    └──────────────────────────────────────────────────┘

    Con flex: 1 (ambos se reparten el espacio al 50%):
    ┌──────────────────────────────────────────────────┐
    │  ┌─────Nombre─────┐       ┌────Apellidos──────┐  │
    │  └────────────────┘       └───────────────────┘  │
    └──────────────────────────────────────────────────┘
    */
}

.paso-numero { /* ✓ y números del 2 al 4*/
    display: inline-block;
    width: 36px;
    height: 36px;
    line-height: 36px;
    border-radius: 50%;
    border: 2px solid #ccc;
    color: #999;
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 5px;
}

.paso-texto { /*Cuenta, Inscripción, Pago y Confirmación*/
    display: block;
    font-size: 13px;
    color: #999;
}

/* Paso completado (✓)  Sobreescribo sus estilos*/
.paso.completado .paso-numero {/*✓*/
    background-color: #16a34a;
    color: #fff;
    border-color: #16a34a;
}

.paso.completado .paso-texto {/*Cuenta*/
    color: #16a34a;
}

/* Paso activo */
.paso.activo .paso-numero {/*2*/
    background-color: #2563eb;
    color: #fff;
    border-color: #2563eb;
}

.paso.activo .paso-texto {/*Inscripción*/
    color: #2563eb;
    font-weight: bold;
}

/* ===========================
   SECCIONES
   =========================== */
fieldset {
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    padding: 25px;
    margin-bottom: 25px;
}

legend {
    font-size: 13px;
    font-weight: bold;
    letter-spacing: 1px;
    color: #555;
    padding: 0 8px;
}

/* ===========================
   CAMPOS DEL FORMULARIO
   =========================== */
.campo {
    margin-bottom: 18px;
}

.campo label {
    display: block;
    font-size: 14px;
    font-weight: bold;
    margin-bottom: 6px;
}

.obligatorio {/*Asteriscos*/
    color: #dc2626;
}

/* Inputs y selects */
input[type="text"],
input[type="email"],
input[type="tel"],
input[type="date"],
select,
textarea {
    width: 100%;
    padding: 10px 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 14px;
    font-family: inherit;
    background-color: #fff;
}

input:focus,
select:focus,
textarea:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);
}

/* Texto de ayuda debajo del campo: 8 dígitos + 1 letra */
small {
    display: block;
    font-size: 12px;
    color: #888;
    margin-top: 4px;
}

/* Textarea */
textarea {
    resize: vertical;
    /*
    Por defecto, el navegador permite al usuario redimensionar un <textarea> arrastrando desde la esquina inferior derecha, tanto en horizontal como en vertical. Con resize: vertical lo limitamos a que solo se pueda hacer más alto o más bajo, pero no más ancho.
    resize: both (por defecto):
    ┌──────────────────┐
    │                  │
    │                  │
    └─────────────────◢│  ← Puedes arrastrar en ambas direcciones
                    ↕↔

    resize: vertical:
    ┌──────────────────┐
    │                  │
    │                  │
    └─────────────────◢│  ← Solo puedes arrastrar arriba/abajo
                    ↕
    */
}

/* ===========================
   FILAS (2 CAMPOS EN LINEA)
   =========================== */
.fila {
    display: flex;
    gap: 20px;
}

.fila .campo {/*repartir los campos en la seccion*/
    flex: 1;
}

/* ===========================
   RADIOS Y CHECKBOXES: Presencial, Online, Semipresencial/Conocimientos/Género
   =========================== */
.opciones-radio,
.opciones-check {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
}

.opciones-radio label,
.opciones-check label {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-weight: normal;
    font-size: 14px;
    padding: 6px 14px;
    border: 1px solid #ccc;
    border-radius: 20px;
    cursor: pointer;
}

.opciones-radio label:hover,/*Conocimientos y Género*/
.opciones-check label:hover {
    border-color: #2563eb;
    background-color: #f0f5ff;
}

/* Checkbox suelto (términos y newsletter) */
.check-label {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    font-weight: normal;
    font-size: 14px;
    cursor: pointer;/*Para que aparezca la "manita"*/
}

.check-label input[type="checkbox"] {
    margin-top: 3px;
}

.check-label a {
    color: #2563eb;
    text-decoration: underline;
}

/* ===========================
   BOTONES FINALES
   =========================== */
.botones {
    display: flex;
    justify-content: center;
    gap: 15px;
    margin-top: 10px;
}

.btn-limpiar {
    padding: 12px 28px;
    border: 1px solid #ccc;
    border-radius: 8px;
    background-color: #fff;
    font-size: 15px;
    cursor: pointer;
    color: #333;
}

.btn-limpiar:hover {
    background-color: #f5f5f5;
}

.btn-enviar {
    padding: 12px 28px;
    border: none;
    border-radius: 8px;
    background-color: #2563eb;
    color: #fff;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
}

.btn-enviar:hover {
    background-color: #1d4ed8;
}

```

### HTML

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Academia WebDev — Formulario de Inscripción</title>
    <link rel="stylesheet" href="estilos.css">
</head>
<body>

    <div class="contenedor-principal">

        <!-- Cabecera -->
        <header class="cabecera">
            <p class="logo">● Academia WebDev</p>
            <h1>Formulario de Inscripción</h1>
            <p class="subtitulo">Rellena todos los campos obligatorios para completar tu matrícula</p>
        </header>

        <!-- Aviso campos obligatorios -->
        <div class="aviso">
            <span class="aviso-icono">ℹ</span>
            Los campos marcados con <strong>*</strong> son obligatorios.
        </div>

        <!-- Pasos -->
        <div class="pasos">
            <div class="paso completado">
                <span class="paso-numero">✓</span>
                <span class="paso-texto">Cuenta</span>
            </div>
            <div class="paso activo">
                <span class="paso-numero">2</span>
                <span class="paso-texto">Inscripción</span>
            </div>
            <div class="paso">
                <span class="paso-numero">3</span>
                <span class="paso-texto">Pago</span>
            </div>
            <div class="paso">
                <span class="paso-numero">4</span>
                <span class="paso-texto">Confirmación</span>
            </div>
        </div>

        <!-- Formulario -->
        <form action="#" method="post">

            <!-- DATOS PERSONALES -->

            <!--
            <fieldset>
                <legend>DATOS PERSONALES</legend>
            ...
            </fieldset>

            <fieldset>
                <legend>DATOS DE CONTACTO</legend>
            ....
            </fieldset>
            -->
            <fieldset><!--Etiqueta para agrupara los campos dentro de un formulario y poder hacer secciones-->
                <legend>DATOS PERSONALES</legend> <!--Etiqueta para ponerle nombre a las secciones-->

                <div class="fila">
                    <div class="campo">
                        <label for="nombre">Nombre <span class="obligatorio">*</span></label>
                        <input type="text" id="nombre" name="nombre" placeholder="Ej: María" required>
                    </div>
                    <div class="campo">
                        <label for="apellidos">Apellidos <span class="obligatorio">*</span></label><!--for del label e id del input se relacionan-->
                        <input type="text" id="apellidos" name="apellidos" placeholder="Ej: García López" required><!--name para envío del formulario-->
                    </div>
                </div>

                <div class="fila">
                    <div class="campo">
                        <label for="dni">DNI / NIE <span class="obligatorio">*</span></label>
                        <input type="text" id="dni" name="dni" placeholder="Ej: 12345678A" required>
                        <small>8 dígitos + 1 letra</small>
                    </div>
                    <div class="campo">
                        <label for="nacimiento">Fecha de nacimiento</label>
                        <input type="date" id="nacimiento" name="nacimiento">
                    </div>
                </div>

                <div class="campo">
                    <label>Género</label>
                    <div class="opciones-radio">
                        <label><input type="radio" name="genero" value="hombre"> Hombre</label>
                        <label><input type="radio" name="genero" value="mujer"> Mujer</label>
                        <label><input type="radio" name="genero" value="no-binario"> No binario</label>
                        <label><input type="radio" name="genero" value="no-indicar"> Prefiero no indicar</label>
                    </div>
                </div>
            </fieldset>

            <!-- DATOS DE CONTACTO -->
            <fieldset>
                <legend>DATOS DE CONTACTO</legend>

                <div class="campo">
                    <label for="email">Correo electrónico <span class="obligatorio">*</span></label>
                    <input type="email" id="email" name="email" placeholder="tu@correo.com" required>
                </div>

                <div class="fila">
                    <div class="campo">
                        <label for="telefono">Teléfono</label>
                        <input type="tel" id="telefono" name="telefono" placeholder="Ej: 612 345 678">
                    </div>
                    <div class="campo">
                        <label for="provincia">Provincia <span class="obligatorio">*</span></label>
                        <select id="provincia" name="provincia" required>
                            <option value="">Selecciona una provincia</option>
                            <option value="madrid">Madrid</option>
                            <option value="barcelona">Barcelona</option>
                            <option value="valencia">Valencia</option>
                            <option value="sevilla">Sevilla</option>
                            <option value="otra">Otra</option>
                        </select>
                    </div>
                </div>

                <div class="campo">
                    <label for="direccion">Dirección</label>
                    <input type="text" id="direccion" name="direccion" placeholder="Calle, número, piso...">
                </div>
            </fieldset>

            <!-- SOBRE EL CURSO -->
            <fieldset>
                <legend>SOBRE EL CURSO</legend>

                <div class="campo">
                    <label>Modalidad <span class="obligatorio">*</span></label>
                    <div class="opciones-radio">
                        <label><input type="radio" name="modalidad" value="presencial" required> Presencial</label>
                        <label><input type="radio" name="modalidad" value="online"> Online</label>
                        <label><input type="radio" name="modalidad" value="semipresencial"> Semipresencial</label>
                    </div>
                </div>

                <div class="fila">
                    <div class="campo">
                        <label for="turno">Turno preferido</label>
                        <select id="turno" name="turno">
                            <option value="sin-preferencia">Sin preferencia</option>
                            <option value="manana">Mañana</option>
                            <option value="tarde">Tarde</option>
                        </select>
                    </div>
                    <div class="campo">
                        <label for="ingles">Nivel de inglés</label>
                        <select id="ingles" name="ingles">
                            <option value="sin-nivel">No sé / Sin nivel</option>
                            <option value="a1">A1</option>
                            <option value="a2">A2</option>
                            <option value="b1">B1</option>
                            <option value="b2">B2</option>
                            <option value="c1">C1</option>
                            <option value="c2">C2</option>
                        </select>
                    </div>
                </div>

                <div class="campo">
                    <label>Conocimientos previos (marca los que ya sabes)</label>
                    <div class="opciones-check">
                        <label><input type="checkbox" name="conocimientos" value="html"> HTML</label>
                        <label><input type="checkbox" name="conocimientos" value="css"> CSS</label>
                        <label><input type="checkbox" name="conocimientos" value="javascript"> JavaScript</label>
                        <label><input type="checkbox" name="conocimientos" value="python"> Python</label>
                        <label><input type="checkbox" name="conocimientos" value="git"> Git</label>
                        <label><input type="checkbox" name="conocimientos" value="ninguno"> Ninguno</label>
                    </div>
                </div>
            </fieldset>

            <!-- COMENTARIOS -->
            <fieldset>
                <legend>COMENTARIOS</legend>

                <div class="campo">
                    <label for="como-conociste">¿Cómo nos conociste?</label>
                    <select id="como-conociste" name="como-conociste">
                        <option value="">Selecciona una opción</option>
                        <option value="redes">Redes sociales</option>
                        <option value="amigo">Un amigo/a</option>
                        <option value="buscador">Buscador (Google, Bing...)</option>
                        <option value="otro">Otro</option>
                    </select>
                </div>

                <div class="campo">
                    <label for="motivacion">¿Por qué quieres estudiar este curso?</label>
                    <textarea id="motivacion" name="motivacion" rows="4" placeholder="Cuéntanos tu motivación, objetivos o lo que quieras que sepamos..."></textarea>
                </div>

                <div class="campo">
                    <label class="check-label">
                        <input type="checkbox" name="terminos" required>
                        He leído y acepto la <a href="#">política de privacidad</a> y los <a href="#">términos y condiciones</a> de la academia. <span class="obligatorio">*</span>
                    </label>
                </div>

                <div class="campo">
                    <label class="check-label">
                        <input type="checkbox" name="newsletter">
                        Acepto recibir comunicaciones comerciales y novedades de Academia WebDev.
                    </label>
                </div>
            </fieldset>

            <!-- Botones -->
            <div class="botones">
                <button type="reset" class="btn-limpiar">Limpiar</button><!--Vaciamos el formulario-->
                <button type="submit" class="btn-enviar">Enviar inscripción →</button> <!--Enviamos-->
            </div>

        </form>
    </div>

</body>
</html>

```

## Solución Ejercicio 2

### CSS

```css
/* ===========================
   RESET BÁSICO
   =========================== */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, Helvetica, sans-serif;
    background-color: #f0f0f0;
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;

    /*
    Sin min-height: 100vh:
    ┌──────────────────────────┐
    │ ┌────────┐               │ ← El body solo mide lo que
    │ │Tarjeta │               │   ocupa su contenido (la tarjeta)
    │ └────────┘               │
    └──────────────────────────┘   No hay espacio vertical donde
                                centrar nada.


    Con min-height: 100vh: vh significa viewport height (la altura visible del navegador)
    ┌──────────────────────────┐
    │                          │
    │                          │
    │        ┌────────┐        │ ← El body ocupa toda la pantalla
    │        │Tarjeta │        │   y la tarjeta queda centrada
    │        └────────┘        │   vertical y horizontalmente
    │                          │
    │                          │
    └──────────────────────────┘
    */
}

/* ===========================
   TARJETA
   =========================== */
.card {/*Tarjeta completa*/
    width: 320px;
    background-color: #fff;
    border-radius: 16px;
    overflow: hidden;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
    position: relative;
    text-align: center;
}

/* ===========================
   BOTÓN CERRAR
   =========================== */
.close-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: none;
    background-color: #f97316;
    color: #fff;
    font-size: 16px;
    cursor: pointer;/*Manita*/
    position: absolute;
    top: 10px;
    right: 10px;
    z-index: 2;/*Para que quede por encima de la cabecera de la tarjeta*/
}

.close-btn:hover {
    background-color: #ea580c;/*Se oscurece*/
}

/* ===========================
   CABECERA DE LA TARJETA
   =========================== */
.card-cover {
    height: 120px;
    background: linear-gradient(135deg, #7c3aed, #6d28d9, #4f46e5);
}

/* ===========================
   AVATAR   
=========================== */

/*
Visualmente:
    
        ┌─────── portada morada ───────┐
        │                               │
        │                               │
        └───────────────────────────────┘
                ┌─────┐ ← avatar-wrap (invisible) subido -40px
                │ ┌─┐ │
                │ │M│ │ ← avatar (naranja con borde blanco)
                │ └─┘ │
         PRO ←  └─────┘  → ● punto verde
  
  
*/
.avatar-wrap {
    position: relative;
    width: 80px;
    height: 80px;
    margin: -40px auto 0;
    /*-40px → lo sube y solapa con la portada
    auto  → lo centra horizontalmente
    0     → sin margen abajo    */
}

/* Círculo con la letra */
.avatar {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background: linear-gradient(135deg, #f97316, #ea580c);
    color: #fff;
    font-size: 32px;
    font-weight: bold;
    display: flex;
    justify-content: center;
    align-items: center;
    border: 4px solid #fff;
}

/* Badge PRO */
.badge-pro {
    position: absolute;
    top: -5px;
    left: -5px;
    background-color: #7c3aed;
    color: #fff;
    font-size: 10px;
    font-weight: bold;
    padding: 2px 6px;
    border-radius: 4px;
}

/* Punto verde de estado */
.status-dot {
    position: absolute;
    bottom: 2px;
    right: 2px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background-color: #22c55e;
    border: 3px solid #fff;
}

/* ===========================
   CUERPO DE LA TARJETA
   =========================== */
.card-body {
    padding: 15px 25px 25px;
}

/* Nombre */
.card-name {
    font-size: 20px;
    color: #333;
    margin-bottom: 4px;
}

/* Rol / profesión */
.card-role {
    font-size: 14px;
    color: #888;
    margin-bottom: 20px;
}

/* ===========================
   ESTADÍSTICAS
   =========================== */
.card-stats {
    display: flex;
    justify-content: space-around;
    margin-bottom: 20px;
    padding-bottom: 20px;
    border-bottom: 1px solid #eee;
}

.stat {
    display: flex;
    flex-direction: column;
    align-items: center;
}

.stat strong {
    font-size: 18px;
    color: #333;
}

.stat span {
    font-size: 12px;
    color: #999;
}

/* ===========================
   BOTÓN VER PERFIL
   =========================== */
.card-btn {
    width: 100%;
    padding: 12px;
    border: none;
    border-radius: 8px;
    background-color: #312e81;
    color: #fff;
    font-size: 15px;
    font-weight: bold;
    cursor: pointer;
}

.card-btn:hover {
    background-color: #3730a3;
}

```


### HTML

```html
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tarjeta de Perfil</title>
    <link rel="stylesheet" href="tarjeta.css">
</head>
<body>

<div class="card">

    <!-- Botón cerrar -->
    <button class="close-btn">✕</button>

    <!-- Portada -->
    <div class="card-cover"></div>

    <!-- Avatar (con badge y estado) -->
    <div class="avatar-wrap">
        <div class="avatar">M</div>
        <span class="badge-pro">PRO</span>
        <span class="status-dot"></span>
    </div>

    <!-- Cuerpo -->
    <div class="card-body">
        <h2 class="card-name">Marta Sánchez ✔</h2>
        <p class="card-role">Desarrolladora Frontend</p>

        <div class="card-stats">
            <div class="stat"><strong>248</strong><span>Proyectos</span></div>
            <div class="stat"><strong>12k</strong><span>Seguidores</span></div>
            <div class="stat"><strong>4.9 ⭐</strong><span>Valoración</span></div>
        </div>

        <button class="card-btn">Ver perfil completo</button>
    </div>

</div>

</body>
</html>

```
# ## Solución Ejercicio 3

### JS (Con algunas validaciones)

```js
/*3. Crea un HTML que a partir de 1 botón, permita cuando el usuario lo pulse se le pidan sus datos personales (Nombre, email y DNI) y se muestre le un mensaje como el siguiente, debes usar JavaScript: (2 puntos)
Se te ha dado de alta correctamente con los siguientes datos: Rita Pérez Ramírez, rita@gmail.com, 111111111A*/

//Validaciones
//Nombre: Vamos a considerar el nombre válido si hay al menos un espacio, usamos la función buscar genérica en nombre con espacio
//cadena: dónde buscar
//caracter: lo que buscamos
function buscar(cadena, caracter){
    let encontrado = false;
    let i = 0;
    let pos = -1;
    while(i<cadena.length && /*encontrado==false*/!encontrado){
        if(cadena[i] == caracter){
            encontrado = true;
            pos = i;
        }
        i++;//pos = pos + 1
    }
    return pos;
}
//Email: Vamos a considerar el email válido si tiene una @, no es el primer caracter y luego hay un . y no están seguidos; y el . no está al final

//a@a.com

function validarEmail(email){
    let valido = email[0] != "@" && email[email.length - 1] != ".";
    if(!valido){//no es válido de momento
        return valido;
    }else{//es válido de momento, tengo que seguir comprobando
        let posArroba = buscar(email, "@");
        let posPunto = buscar(email, ".");

        valido = valido && posArroba != -1 && posPunto != -1 && posArroba<posPunto && /*5-3 > 1*/ (posPunto-posArroba)>1;
        return valido;
    }
}
const alta = ()=>{
    //Nombre, email y DNI
    let nombreC, dni;
    let nombreValido;
    do{
        nombreC = prompt("Inserta el nombre completo de la persona que quieres dar de alta");
        nombreValido = buscar(nombreC," ") != -1;
        if(!nombreValido){
            alert("Debes incluir los apellidos");
        }
    }while(/*validarNombre(nombreC)==false*/!nombreValido);


    let email, emailValido;
    do{
        email= prompt("Inserta el email de esa persona");
        emailValido = validarEmail(email);
        if(!emailValido){
            alert("Debes darnos un email con formato válido");
        }

    }while(!emailValido);
    
    dni = prompt("Inserta el dni de esa persona");

    alert("Se te ha dado de alta correctamente con los siguientes datos: "+nombreC+", "+email+", "+dni)
}

```

### HTML

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <script src="ejercicio3_examen.js"></script>
</head>
<body>
    <button onclick="alta();">Insertar datos</button>
</body>
</html>
```