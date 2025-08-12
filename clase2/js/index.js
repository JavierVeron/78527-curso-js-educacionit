// Ejecución síncrona
/* console.log("1- Inicio del Programa");
console.log("2- Procesando...");
console.log("3- Fin del Programa"); */

// Ejecución asíncrona
/* console.log("1- Inicio del Programa");

setTimeout(() => {
    console.log("2a- Procesando...");
}, 2000);

setTimeout(() => {
    console.log("2b- Procesando...");
}, 1000);

setTimeout(() => {
    console.log("2c- Procesando...");
}, 0);

console.log("3- Fin del Programa"); */

// 3 formas de agregar un evento a un elemento html
const saludar = () => {
    alert("Hola a Todos!");
}

const boton = document.getElementById("boton");

// Opción #1 => método addEventListener
/* boton.addEventListener("click", saludar); */
/* boton.addEventListener("click", () => {
    console.log("Hiciste Click en el botón!");
}); */

// Opción #2 => propiedad onclick
//boton.onclick = saludar;
/* boton.onclick = () => {
    console.log("Hiciste Click en el botón!");
} */

// Opción #3 => agregando el atributo onclick en el elemento html
//---

/* boton.onmouseover = () => {
    console.log("Estoy sobre el botón");
}

boton.onmouseout = () => {
    console.log("Estoy fuera del botón");
} */


// Propagación de Eventos
/* const uno = document.getElementById("uno");
const dos = document.getElementById("dos");
const tres = document.getElementById("tres");

tres.addEventListener("click", (event) => {
    //event.stopPropagation();
    //event.stopImmediatePropagation();
    console.log("Hiciste click en el DIV #3!");
})

dos.addEventListener("click", (event) => {
    //event.stopPropagation(event);
    console.log("Hiciste click en el DIV #2!");
})

uno.addEventListener("click", (event) => {
    //event.stopPropagation();
    console.log("Hiciste click en el DIV #1!");
}) */

// Detener el envío del Formulario
const formLogin = document.getElementById("formLogin");
const btnEnviar = document.getElementById("btnEnviar");

const enviarFormulario = (event) => {
    const email = document.getElementById("email");
    const emailError = document.getElementById("emailError");
    const clave = document.getElementById("clave");
    const claveError = document.getElementById("claveError");

    event.preventDefault(); // detener el envío del formulario

    if (email.value == "") {
        email.classList.remove("is-valid");
        email.classList.add("is-invalid");
        emailError.innerHTML = "Complete el campo Email!";
        return false;
    } else {
        email.classList.remove("is-invalid");
        email.classList.add("is-valid");
        emailError.innerHTML = "";
    }

    if (clave.value == "") {
        clave.classList.remove("is-valid");
        clave.classList.add("is-invalid");
        claveError.innerHTML = "Complete el campo Clave!";
        return false;
    } else {
        clave.classList.remove("is-invalid");
        clave.classList.add("is-valid");
        claveError.innerHTML = "";
    }

    formLogin.submit(); // Envio el formulario
}

//btnEnviar.addEventListener("click", enviarFormulario);

// Personalizar el Evento
/* formLogin.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = event.target.email.value.trim();
    if (!email) return alert("Ingresa su Email");
    document.dispatchEvent(new CustomEvent("formularioEnviado", { detail: { email } }));
})

document.addEventListener("formularioEnviado", (e) =>
    document.getElementById("mensaje").textContent = `Bienvenido, ${e.detail.email}!`
); */


// Eventos del Mouse
boton.onmouseenter = () => {
    console.log("Estoy sobre el Mouse!");
}

boton.onmouseleave = () => {
    console.log("Estoy fuera del Mouse!");
}

boton.onmousedown = () => {
    console.log("Estoy presionado el botón izquierdo del Mouse!");
}

boton.onmouseup = () => {
    console.log("Estoy soltando el botón izquierdo del Mouse!");
}

boton.oncontextmenu = (event) => {
    event.preventDefault();
    console.log("Menú contextual");
}

document.getElementById("contenido").addEventListener("contextmenu", (event) => {
    event.preventDefault();
})


const turnos = [
    {id:1, nombre:"Juan Perez", fecha:"2025-08-12", hora:"20:30", especialidad:"Cardiologia"},
    {id:1, nombre:"Juan Perez", fecha:"2025-08-12", hora:"20:30", especialidad:"Cardiologia"},
    {id:1, nombre:"Juan Perez", fecha:"2025-08-12", hora:"20:30", especialidad:"Cardiologia"},
]