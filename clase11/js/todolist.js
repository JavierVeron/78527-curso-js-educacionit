const cargarLocalStorage = () => {
    return JSON.parse(localStorage.getItem("tareas")) || [];
}

const guardarLocalStorage = (tarea) => {
    const tareas = cargarLocalStorage();
    tareas.push(tarea);
    localStorage.setItem("tareas", JSON.stringify(tareas));
}

const cargarTareas = () => {
    const tareas = cargarLocalStorage();
    const contenido = document.getElementById("contenido");
    let contenidoHTML = "";

    if (tareas.length == 0) {
        contenidoHTML = `<div class="alert alert-secondary" role="alert">No se encontraron Tareas!</div>`;
    } else {
        contenidoHTML += `<ul class="list-group list-group-flush">`

        for (const item of tareas) {
            contenidoHTML += `<li class="list-group-item">${item}</li>`;
        }

        contenidoHTML += `</ul>`
    }
    
    contenido.innerHTML = contenidoHTML;
}

const agregarTarea = () => {
    const tarea = document.getElementById("nombreTarea");
    guardarLocalStorage(tarea.value);
    tarea.value = "";
    cargarTareas();
}

const botonTarea = document.getElementById("botonTarea");
botonTarea.addEventListener("click", agregarTarea);
cargarTareas();