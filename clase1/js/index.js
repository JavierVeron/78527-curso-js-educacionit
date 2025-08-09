// BOM
/* window.navigator.geolocation.getCurrentPosition((posicion) =>
{
    // Obtiene la posición geográfica actual
    console.log(posicion);
    console.log(posicion.coords);
}) */

/* window.navigator.clipboard.writeText('Esto se copiará al portapapeles')
.then(resultado => {
    console.log(resultado);
    
}) */

/* window.onload = function()
{
    // El evento OnLoad sirve para
    // ejecutar código al cargarse la página
    console.log("Hola a Todos! Estamos cursando JS Avanzado!");
    //document.getElementById("encabezado").innerHTML = "Educación IT"
} */


// DOM
// getElementById => Busca y devuelve 1 elemento HTML
/* const encabezado = document.getElementById("encabezado")
console.log(encabezado);
encabezado.className = "text-primary fw-bold";
encabezado.innerHTML = "Educación IT"
encabezado.title = "Academia de Cursos Online" */
//document.getElementById("parrafo").innerHTML = "Curso de JS Avanzado"

// getElementsByClassName => Devuelve un array de elementos html
/* const paises = document.getElementsByClassName("paises");
console.log(paises);
paises[1].innerHTML = "Estados Unidos <b>(Norteamérica)</b>" // permite ingresar contenido html
paises[5].innerText = "Australia <b>(Oceanía)</b>" // permite ingresar texto en formato texto planno
paises[4].textContent = "Australia <b>(Oceanía)</b>" */

// getElementsByTagName => Devuelve un array de elementos html
/* const paises = document.getElementsByTagName("li");
console.log(paises); */

// querySelector => Permite seleccionar de una forma avanzada 1 elemento html
/* const pais = document.querySelector("p.paises");
console.log(pais);
const parrafo = document.querySelector("#parrafo");
parrafo.innerHTML = "Curso de JS Avanzado"; */

// querySelectorAll => Permite seleccionar de una forma avanzada más de un elemento html
/* const paises = document.querySelectorAll("li.paises");
console.log(paises);
// Recorrer cada uno de los elementos del array
for (const pais of paises) {
    pais.className = "text-success fw-bold";  
} */


// createElement => Permite crear elementos html
const parrafo2 = document.createElement("p");
console.log(parrafo2);
parrafo2.id = "parrafo2"
parrafo2.innerHTML = "Ingresa a tu clase con ";
parrafo2.className = "text-secondary fw-bold fs-2";
const zoom = document.createElement("span");
zoom.className = "text-primary fw-bold fs-1";
zoom.innerHTML = "Zoom";
parrafo2.append(zoom);
//document.body.appendChild(parrafo2);
document.getElementById("contenido").appendChild(parrafo2); // Agrega al final igual que el append
//document.body.append(parrafo2);
//document.body.prepend(parrafo2); // Agrega al comienzo


// Template String o Plantilla Literal
/* const bebida = {id:1, nombre:"Coca Cola", precio:3000};
let texto1 = "#" + bebida.id + " - " + bebida.nombre + " $" + bebida.precio;
let texto2 = `#${bebida.id} - ${bebida.nombre.toUpperCase()} $${bebida.precio*1.2}`;
console.log(texto1);
console.log(texto2); */


// Document create Fragment
/* const f = document.createDocumentFragment();
const names = ["susana", "andrea", "lorena"];
names.forEach(n => f.innerHTML += `<div>${n}</div>`);
document.getElementById("contenido").appendChild(f); */


// Renderizado de contenido html dinámico
/* const productos = [
    {id:1, nombre:"Hamburguesa", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXzqebG/200/200/original?country=ar"},
    {id:2, nombre:"Hamburguesa con Queso", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqX8TYcp/200/200/original?country=ar"},
    {id:3, nombre:"McFiesta", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXakvb9/200/200/original?country=ar"}
]

const contenido2 = document.getElementById("contenido2");
let contenidoHTML = "";

productos.forEach(item => (
    contenidoHTML += `<div class="col">
        <div class="card border-0 shadow p-3 mb-5 bg-body-tertiary rounded">
            <img src="${item.imagen}" class="card-img-top" alt="Producto #${productos.id}">
            <div class="card-body">
                <h5 class="card-title">${item.nombre}</h5>
            </div>
        </div>
    </div>`
))

contenido2.innerHTML = contenidoHTML; */


// Declaración de Funciones
// Opción #1 => clásica utilizando la palabra
/* function saludar(nombre) {
    alert("Hola, " + nombre);
} */

// Opción #2 => función anónima (función que no tiene nombre, pero es guardada es un variable, se recomienda usar const)
/* const saludar = function (nombre) {
    alert("Hola, " + nombre);
} */

// Opción #3 => función flecha o arrow function (función que no tiene nombre, se usa "=>" pero es guardada es un variable, se recomienda usar const)
/* const saludar = (nombre) => {
    alert("Hola, " + nombre);
}

saludar("Esau"); */


// Dataset
/* const data = { mostrar: false }
const elementoHTML = document.querySelector("*[data-if]");
console.log(elementoHTML.dataset.if);

if (elementoHTML.dataset.if != "false") {
    elementoHTML.innerHTML = "";
} */

// setAttribute
/* const parrafo = document.getElementById("parrafo");
parrafo.setAttribute("title", "Nombre del Curso"); // Modificar el atributo title
parrafo.title = "Nombre del Curso"; // Modificar la propiedad title (es equivalente a setAttribute)
parrafo.innerHTML = "Curso de JavaScript Avanzado"; */

// getAttribute
/* const parrafo = document.getElementById("parrafo");
console.log(parrafo.getAttribute("title"));
parrafo.setAttribute("sarasa", "Nombre del Curso"); // Modificar el atributo title
parrafo.innerHTML = "Holaaaa"; // Modificar el atributo title */


