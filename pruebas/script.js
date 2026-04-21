const div = document.getElementById("resultados");

const insertaP = (texto) => {
    let p = document.createElement("p");
    let nTexto = document.createTextNode(texto);
    p.appendChild(nTexto);
    div.appendChild(p);
}

const esLetra = (letra) => {
    const letrasValidas = "AZÑÁÉÍÓÚ";
    const letraM = letra.toUpperCase();
    return (letraM >= letrasValidas[0] && letraM <= letrasValidas[1]) || letrasValidas.includes(letraM);
}
const soloLetras = (cadena) => {
    let i = 0;

    while (i < cadena.length && esLetra(cadena.charAt(i))) {
        i++;
    }
    return i == cadena.length;
}
const nombreApellidosValidos = (cadena) => {
    const letrasValidas = "AZÑÁÉÍÓÚ";
    const primera = cadena.charAt(0);
    return soloLetras(cadena) && ((primera >= letrasValidas[0] && primera <= letrasValidas[1]) || letrasValidas.includes(primera));
}


const registrar = () => {
    let nombre = document.getElementById("nombre").value;
    if (nombreApellidosValidos(nombre)) {
        insertaP("Nombre válido");
    } else {
        insertaP("Nombre NO válido");
    }
    let apellidos = document.getElementById("apellidos").value;
    apellidosSeparados = apellidos.split(" ");
    if (nombreApellidosValidos(apellidosSeparados[0]) && nombreApellidosValidos(apellidosSeparados[1])) {
        insertaP("Apellidos válidos");
    } else {
        insertaP("Apellidos NO válidos");
    }
    let email = document.getElementById("email").value;
    let email2 = document.getElementById("email2").value;
    if(email==email2){
        insertaP("Email confirmado");
    }else{
        insertaP("Email NO confirmado");
    }

}
//DNI
//TRWAGMYFPDXBNJZSQVHLCKE
//n%23 = posLetra
//n=3 => 3%23 = 3 -> posLetra = 3 letra = "A"