// Diferentes tipos de console
/* console.log("Console tradicional");
console.info("Información");
console.warn("Advertencia");
console.error("Error");

const productos = [
    {id:1, nombre:"Hamburguesa", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXzqebG/200/200/original?country=ar"},
    {id:2, nombre:"Hamburguesa con Queso", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqX8TYcp/200/200/original?country=ar"},
    {id:3, nombre:"McFiesta", imagen:"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$kqXakvb9/200/200/original?country=ar"}
]
console.table(productos);

const limpiarConsola = () => {
    console.clear();
} */


// Cronometar el tiempo
/* console.time("tiempo");
const tope = 100000

for (let i=0; i<tope; i++) {
    console.log(i);
}

console.timeEnd("tiempo"); */


// Crear una cookie
// Crear una cookie con vencimiento
/* document.cookie = "usuario=Juan; expires=Fri, 31 Dec 2025 23:59:59 GMT; path=/"
// Leer una cooke
function leerCookie(nombre) {
    let cookies = document.cookie.split("; ");
    for (let c of cookies) {
        let [clave, valor] = c.split("=");
        if (clave === nombre) return valor;
    }
    return null;
}

console.log(leerCookie("usuario")); // "Juan"
// Eliminar una cookie
document.cookie = "usuario="; */


// localStorage y sessionStorage
// Crear una localStorage
/* localStorage.setItem("nombre", "Diego");
localStorage.setItem("edad", 30);
localStorage.setItem("soltero", true); */

// Leer una localStorage
let nombre = localStorage.getItem("nombre")
let edad = localStorage.getItem("edad");
console.log("Mi nombre es: " + nombre + " y tengo: " + edad);

// Modificamos una localStorage (si existe previamente, te pisa la LS con el nuevo valor)
localStorage.setItem("nombre", "Laura");

// Borrar una localStorage
localStorage.removeItem("edad")

// Elimina todas las localStorage
localStorage.clear();

// PENDIENTE: COMO ALMACENAR LOCALSTORAGE CON OBJETOS Y ARRAYS
