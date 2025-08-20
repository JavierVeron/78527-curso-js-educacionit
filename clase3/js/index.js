// Manejo avanzado de la UI
/* const origen = document.getElementById("origen");
const destino = document.getElementById("destino");
const elemento = document.getElementById("burger1");
elemento.addEventListener("dragstart", function(event) {
    console.log("Comienzas a arrastrar el elemento");
    // Cambiar el estilo para dar retroalimentación visual
    event.target.style.opacity = "0.5";
});
elemento.addEventListener("drag", function(event) {
    console.log("Estás arrastrando el elemento");
    // Cambiar el estilo para dar retroalimentación visual
    event.target.style.opacity = "0.5";
});
elemento.addEventListener("dragend", function(event) {
    console.log("Terminaste de arrastrar el elemento");
    // Cambiar el estilo para dar retroalimentación visual
    event.target.style.opacity = "1";
    origen.removeChild(elemento);
    destino.appendChild(elemento);
});
destino.addEventListener("dragover", function(event) {
    destino.className = "col bg-danger p-5"
}); */
/* destino.addEventListener("drop", function(event) {
    event.preventDefault();
    console.log("Elemento soltado en el área de destino");
    // Obtener el elemento arrastrado y moverlo al destino
    destino.appendChild(elemento);
}); */

// Eventos del Teclado
/* const campoNombre = document.getElementById("nombre");
const divNombreError = document.getElementById("nombreError");

campoNombre.addEventListener("keydown", () => {
    divNombreError.innerHTML = "Escribiendo...";
})

campoNombre.addEventListener("keyup", (event) => {
    divNombreError.innerHTML = "Última tecla pulsada: " + event.key;
    console.log(event.keyCode);    
}) */

// Envío del Formulario
/* const enviarFormulario = () => {
    const form1 = document.getElementById("form1");
    form1.submit(); // Envía el Formulario
} */

const validarFormulario = (event) => {
    event.preventDefault(); // detener el envio del formulario
    const campoNombre = document.getElementById("nombre");
    const campoEmail = document.getElementById("email");

    if (campoNombre.value.length < 3) {
        campoNombre.classList.add("is-invalid");        
        return false;
    } else {
        campoNombre.classList.remove("is-invalid");
    }

    if (campoEmail.value == "") {
        campoEmail.classList.add("is-invalid");
        return false;
    } else {
        campoEmail.classList.remove("is-invalid");
    }

    form1.submit();
}

const form1 = document.getElementById("form1");
// Opcion #1
form1.addEventListener("submit", validarFormulario);
// Opcion #2
/* form1.onsubmit = () => {
    validarFormulario();
} */

/* let texto = "javier.veron@gmail.com";
console.log(texto.length);
console.log(texto.split("@"));

for (const letra of texto) {
    console.log(letra, letra.charCodeAt());
} */

/* javiergmail.com
nombre@dominio.com */

// Expresiones Regulares
//var re = /ab+c/
/* var re = new RegExp('ab+c');
let resultado = re.test("bcedario");
console.log(resultado); */

// Promesas o Promises
/* const miPromesa = new Promise((resolve, reject) => {
    let exito = true;
    
    if (exito) {
        resolve("Operación exitosa");
    } else {
        reject("Hubo un error");
    }
});

miPromesa
.then(resultado => {
    console.log(resultado);
})
.catch(error => {
    console.log("Error: " + error);
}) */


// Consumo de una API
/* fetch('https://jsonplaceholder.typicode.com/users')
.then(response => response.json())
.then(data => {
    console.log(data);
    let contenidoHTML = "";

    for (const elemento of data) {
        contenidoHTML += `<li class="list-group-item">${elemento.name} (${elemento.email})</li>`;
    }

    document.getElementById("lista").innerHTML = contenidoHTML;
})
.catch(error => {
    console.log("Error: " + error);
    document.getElementById("lista").innerHTML = `<div class="alert alert-danger" role="alert">Error en la conexión con la API!</div>`;
}); */


// Promise all
/* const promise1 = Promise.resolve(3);
const promise2 = 42;
const promise3 = new Promise((resolve, reject) => {
    //setTimeout(resolve, 3000, "foo");
    setTimeout(() => {
        resolve("Listo!")
    }, 3000);
});
Promise.all([promise1, promise2, promise3]).then((values) => {
console.log(values);
});
// Expected output: Array [3, 42, "foo"] */

// Promise allSettled
/* const promise1 = Promise.resolve(3);
const promise2 = new Promise((resolve, reject) =>
    setTimeout(reject, 100, "foo"),
);
const promises = [promise1, promise2];
Promise.allSettled(promises).then((results) =>
results.forEach((result) => console.log(result.status)));
// Expected output:
// "fulfilled"
// "rejected" */

// Promise race => devuelve la primera promesa que se cumpla o rechace
/* const promise1 = new Promise((resolve, reject) => {
    setTimeout(resolve, 3000, "one");
});
const promise2 = new Promise((resolve, reject) => {
    setTimeout(resolve, 2000, "two");
});
Promise.race([promise1, promise2]).then((value) => {
console.log(value);
// Both resolve, but promise2 is faster
});
// Expected output: "two" */

// Promise any => devuelve la primera promesa que se cumpla
/* const promise1 = Promise.reject(0);
const promise2 = new Promise((resolve) => setTimeout(resolve, 2000, "quick"));
const promise3 = new Promise((resolve) => setTimeout(resolve, 1000, "slow"));
const promises = [promise1, promise2, promise3];
Promise.any(promises).then((value) => console.log(value)); */

// Promisificación => declarar una función que devuelva una promesa
/* const cupon = (codigo) => {
    return new Promise((res, rej) => {
        if (codigo == "PROMO10") {
            res("FELICITACIONES! TENES UN 10% DE DESCUENTO!");
        } else {
            rej("NO EXISTE EL CÓDIGO!");
        }
    })
}

cupon("PROMO10")
.then(resultado => {
    console.log(resultado);
})
.catch(resultado => {
    console.log("Error: " + resultado);
}) */


// Ejecución de forma síncrona
/* funcSync1();
funcSync2();
funcSync3(); */

// Ejecución de forma asíncrona
/* funcAsync1(); // termina en #3
funcAsync2(); // termina en #1
funcAsync3(); // termina en #2 */

// Async/Await (funciones asíncronas)
/* async function f() {
    return 1;
}
f().then(alert); //  */

// Consumo de una API con una función asíncrona
async function consumirAPI(url) {
    const response = await fetch(url);    
    const data = await response.json();
    
    return data;
}

consumirAPI('https://jsonplaceholder.typicode.com/posts')
.then(resultado => {
    console.log(resultado);  
})
