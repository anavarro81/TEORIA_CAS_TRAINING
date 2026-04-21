/*{
    "message": "https://images.dog.ceo/breeds/kelpie/n02105412_6476.jpg",
    "status": "success"
}*/

/*console.log("https://images.dog.ceo/breeds/komondor/n02105505_4021.jpg".split("/"));
*/
const insertarImg = (url, pos)=>{
    let td = document.getElementById(pos);
    let img = document.createElement("img");
    img.style = "display:inline";
    img.src = url;
    td.appendChild(img);
}
let contPerros = 0;//Para la cantidad de perros de la tabla
let contClicks = 0; //Para la cantidad de veces que se pulsa el botón
const random = () => {
    fetch("https://dog.ceo/api/breeds/image/random")
        .then(res => res.json())
        .then(perro => {
            contClicks++;
            let img = document.getElementsByTagName("img")[0];
            img.style = "display:inline";
            if(contClicks >= 2){
                contPerros++;
                if(contPerros<=20){
                    insertarImg(img.src, ""+contPerros);
                    let raza = img.src.split("/")[4];
                    if(localStorage[raza]){
                        localStorage[raza]++;
                    }else{
                        localStorage[raza]=1;
                    }
                }
            }
            img.src = perro.message;
        })
}
