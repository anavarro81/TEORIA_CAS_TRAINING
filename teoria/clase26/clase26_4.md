# Ejemplo usando HTML, CSS (librería), JS, Firebase, async, await, import, export...

- readme.txt

```

    HTML
    JS
    Firebase 
    CSS - Bootstrap (Bootswatch - Pulse)

```

- index.html: 

```HTML

    <!DOCTYPE html>
    <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta http-equiv="X-UA-Compatible" content="IE=edge">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>CRUD Firebase</title>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootswatch@4.5.2/dist/pulse/bootstrap.min.css"
                integrity="sha384-L7+YG8QLqGvxQGffJ6utDKFwmGwtLcCjtwvonVZR/Ba2VzhpMwBz51GaXnUsuYbj" crossorigin="anonymous">
        </head>

        <body>
            <div class="card text-white bg-info mb-6  offset-md-4" style="max-width: 20rem;">
                <div class="card-header">Formulario Tareas</div>
                <div class="card-body">
                    <form id="task-form">
                        <input type="text" id="task-title" class="form-control" placeholder="Título de la tarea"
                            autofocus>
                        <textarea id="task-description" class="form-control" placeholder="Descripción de la tarea" cols="10"
                            rows="5"></textarea>
                        <br>

                        <input type="submit" value="Enviar Tarea" class="btn btn-lg btn-primary" id="task-button">

                    </form>

                </div>
            </div>
            <br>
            <h3>Listado de tareas existente</h3>

            <script src="utils.js" type="module" defer></script>
            <script src="index.js" type="module" defer></script>
        </body>

    </html>

```
- utils.js

```javascript 
// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.5.0/firebase-app.js";
import { getFirestore, collection, getDocs, doc, setDoc, deleteDoc } from 'https://www.gstatic.com/firebasejs/10.5.0/firebase-firestore.js';

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyAyWFcVX2LBdEEMTWVN_ELCNHcvO0TfI6E",
    authDomain: "ifcd77.firebaseapp.com",
    projectId: "ifcd77",
    storageBucket: "ifcd77.appspot.com",
    messagingSenderId: "717166649638",
    appId: "1:717166649638:web:0b6d7d9086158fb3ee21e7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

export async function getTasks() {
    const querySnapshot = await getDocs(collection(db, "tasks"));
    querySnapshot.forEach((doc) => {
        createCard(doc.id, doc.data());
    });
}

function createCard(id, task) {
    const principalDiv = document.createElement('div');
    principalDiv.setAttribute("class", "card bg-light mb-3");
    principalDiv.style = "max-width: 20rem;";
    principalDiv.setAttribute("name", id);

    const headerDiv = document.createElement('div');
    const contentDiv = document.createTextNode("Id: " + id);
    headerDiv.setAttribute("class", "card-header");
    headerDiv.appendChild(contentDiv);
    principalDiv.appendChild(headerDiv);

    const bodyDiv = document.createElement('div');
    const pTitle = document.createElement("p");
    const pTitleText = document.createTextNode("Title: " + task.title);
    const hr = document.createElement('hr');
    const pDesc = document.createElement("p");
    const pDescText = document.createTextNode("Description: " + task.description);

    pTitle.appendChild(pTitleText);
    bodyDiv.appendChild(pTitle);
    bodyDiv.appendChild(hr);
    pDesc.appendChild(pDescText);
    bodyDiv.appendChild(pDesc);
    bodyDiv.appendChild(hr);

    const input = document.createElement("input");
    input.type = "button";
    input.value = "Borrar Tarea";
    input.setAttribute("name", "delete");
    input.setAttribute("id", id);
    bodyDiv.appendChild(input);

    principalDiv.appendChild(bodyDiv);
    document.body.appendChild(principalDiv);
    const br = document.createElement("br");
    document.body.appendChild(br);
}

function generateRandomIdTask(num) {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    const charactersLength = characters.length;
    for (let i = 0; i < num; i++) {
        result += characters.charAt(Math.floor(Math.random() * charactersLength));
    }
    return result;
}

export async function insertTask(task) {
    await setDoc(doc(db, "tasks", generateRandomIdTask(20)), task);
    alert("Insertada la tarea: " + task.title);
}

export async function deleteTask(id) {
    await deleteDoc(doc(db, "tasks", id));
    alert("Borrada la tarea: " + id);
}
```

- index.js

```javascript 

    //Me traigo mi db firestore
    import { getTasks, insertTask, deleteTask} from "./utils.js";
    //console.log(db);
    //Extraigo todos los documentos de tasks y creo tarjetas con ellos
    await getTasks();


    //Obtenemos el form y capturamos el submit
    const form = document.getElementById("task-form");
    form.addEventListener("submit", e => {
        e.preventDefault();
        const task = {
            title: form["task-title"].value,
            description: form["task-description"].value
        }

        insertTask(task);
    })


    const buttonsCardD = document.getElementsByName("delete");
    buttonsCardD.forEach(element => {
        element.addEventListener("click",  () => {
            var divDelete = element.parentNode.parentNode;
            document.body.removeChild(divDelete);
            //console.log("Estoy borrando la tarea: "+element.id);
            deleteTask(element.id);
        })
    });

```

## Ejercicios
1. Crea tu proyecto, BD y colección tasks en Firestore dentro de Firebase
2. Cambia los datos de acceso usando los de tu aplicación
3. Añade la actualización de datos a la aplicación y mejora en la medida de lo posible la UI.
