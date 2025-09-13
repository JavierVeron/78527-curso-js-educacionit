// Programación asíncrona y modularidad
/* const asyncIterable = {
    [Symbol.asyncIterator]() {
        let i = 0;
        return {
            async next() {
                if (i < 3) {
                    await new Promise(resolve => setTimeout(resolve, 1000)); // Simula retardo
                    return { value: i++, done: false };
                }
                return { done: true };
            }
        };
    }
};

// Uso del iterador asíncrono con `for await...of`
(async () => {
    for await (const value of asyncIterable) {
        console.log(value); // Se imprimen 0, 1, 2 con 1 segundo de intervalo
    }
})(); */


/* function saludar() {
    console.log("hola")
    return "hola"
    console.log("hola")
} */

// Funciones asincronas generadoras
/* async function* contadorAsincrono() {
    for (let i = 0; i < 3; i++) {
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simula retardo
        yield i;
    }
}

// Uso del generador asíncrono
(async () => {
    for await (const num of contadorAsincrono()) {
        console.log(num); // Se imprimen 0, 1, 2 con 1 segundo de intervalo
    }
})(); */


// Ejemplo
/* async function* fetchPaginas(urlBase) {
    let pagina = 1;
    while (pagina) {
        const respuesta = await fetch(`${urlBase}/posts/${pagina}/comments`);
        const datos = await respuesta.json();
        if (!datos.length) break;
        yield datos;
        pagina++;
    }
}

// Uso del generador para consumir la API de manera eficiente
(async () => {
    for await (const datos of fetchPaginas('https://jsonplaceholder.typicode.com')) {
        console.log(datos);
    }
})(); */

// Ejemplo para leer archivos
/* async function* leerArchivo(archivo) {
    const lector = archivo.stream().getReader();    
    const decodificador = new TextDecoder();
    let { value, done } = await lector.read();
    while (!done) {        
        yield decodificador.decode(value);
        ({ value, done } = await lector.read());
    }
}

// Uso del generador con un archivo
(async () => {
    const archivo = new File(["Primera línea\nSegunda línea\n"], "http://127.0.0.1:5500/clase8/prueba.txt");
    for await (const linea of leerArchivo(archivo)) {
        console.log(linea); // Imprime línea por línea
    }
})(); */

// Ejemplo de lectura de websockets
/* async function* recibirMensajes(socket) {
    while (true) {
        yield new Promise(resolve => socket.onmessage = event => {            
            resolve(event.data)
        });
    }
}

// Uso del generador con WebSockets
const socket = new WebSocket('https://echo.websocket.org/.sse');
(async () => {
    for await (const mensaje of recibirMensajes(socket)) {        
        console.log('Mensaje recibido:', mensaje);
    }
})(); */


// import y export de funciones
/* import sumar2, { sumar } from "./matematica.js";

console.log("Resultado Suma: " + sumar(10, 20));
console.log("Resultado Suma2: " + sumar2(10, 20)); */


// import y export de funciones
/* import { sumar } from "./matematica2.js";

console.log("Resultado Suma: " + sumar(10, 20)); */


// import y export de funciones con alias
/* import { sumar as sumarConParametros } from "./matematica.js";

console.log("Resultado Suma: " + sumarConParametros(10, 20)); */


// import y export de funciones como objeto
/* import * as Mate from "./matematica.js";

console.log("Resultado Suma: " + Mate.sumar(10, 20)); */


// Lady Loading
/* const divResultado = document.getElementById("resultado");

document.getElementById("boton").addEventListener("click", async () => {
    const {getDolares} = await import("./dolarapi.js");
    const response = await getDolares();
    //console.log(response);
    
    divResultado.innerHTML = `<p>${response[0].casa}: Compra: <b>$${response[0].compra}</b> - Venta: <b>$${response[0].venta}</b></p>
    <p>${response[1].casa}: Compra: <b>$${response[1].compra}</b> - Venta: <b>$${response[1].venta}</b></p>`
}); */


// Proxy
/* const bebida = {id:1, nombre:"Coca Cola", precio:3500}
bebida.precio = 4000;
bebida.categoria = "gaseosas";
console.log(bebida);
console.log(Object.keys(bebida)); */

// Proxy get
/* const handler = {
    get(target, prop) {
        return prop in target ? target[prop] : `La propiedad "${prop}" no existe`;
    }
};

const persona = { nombre: "Juan", edad: 30 };
const bebida = {id:1, nombre:"Coca Cola", precio:3500}
const proxyPersona = new Proxy(persona, handler);
const proxyBebida = new Proxy(bebida, handler);
console.log(proxyPersona.nombre); // "Juan"
console.log(proxyPersona.apellido); // "La propiedad 'apellido' no existe"
console.log(proxyBebida.nombre); 
console.log(proxyBebida.categoria); // "La propiedad 'categoria' no existe" */

/* const objDatos = { nombre: "Sofía", edad: 25 };
const proxyDatos = new Proxy(objDatos, {
    get: (target, prop) => `Propiedad: ${prop} - Valor: ${target[prop]}`
}
);
console.log(proxyDatos.nombre);
console.log(proxyDatos.edad); */

// Proxy Set
/* const proxyUsuario = new Proxy(
    { nombre: "Luis" },
    { 
        get: (target, prop) => "=> " + target[prop] + " <=",
        set: (target, prop, value) => typeof value !== "string" ? console.log(`Error: El valor de ${prop} debe ser una cadena`) : target[prop] = value.toUpperCase()
    }
);
proxyUsuario.nombre = 123; // "Error: El valor de nombre debe ser una cadena"
proxyUsuario.nombre = "Carlos";
console.log(proxyUsuario.nombre); // CARLOS */

/* const handler = {
    has(target, prop) {
        return prop in target ? true : false;
    },
    deleteProperty: (target, prop) => prop in target ? (console.log(`Eliminando propiedad: ${prop}`), delete target[prop], true) : (console.log(`No se puede eliminar: ${prop}, no existe`), false)
};
const persona = { nombre: "María", edad: 40 };
const proxyPersona = new Proxy(persona, handler);
console.log("nombre" in proxyPersona); // true
console.log("apellido" in proxyPersona); // false
delete proxyPersona.edad;
console.log(proxyPersona); */


// Reflect
/* const handler = {
    get(target, prop, receiver) {
        console.log(`Accediendo a la propiedad: ${prop}`);
        return Reflect.get(target, prop, receiver); // Mantiene el comportamiento original
    },
    set(target, prop, value, receiver) {
        console.log(`Modificando la propiedad: ${prop}`);
        return Reflect.set(target, prop, value, receiver);
    }
};

const persona = { nombre: "Andrés", edad: 35 };
const proxyPersona = new Proxy(persona, handler);
console.log(proxyPersona.nombre); // "Accediendo a la propiedad: nombre" → "Andrés"
proxyPersona.edad = 40; // "Modificando la propiedad: edad"
console.log(proxyPersona.edad); // 40
console.log(proxyPersona); */

// Reflect
/* const persona = { nombre: "Elena", edad: 22 };
// Reflect GET
console.log(Reflect.get(persona, "nombre")); // "Elena"
// Reflect SET
Reflect.set(persona, "edad", 30);
console.log(persona.edad); // 30
// Reflect HAS
console.log(Reflect.has(persona, "apellido")); // valida y devuelve false
// Reflect DeleteProperty
Reflect.deleteProperty(persona, "edad"); // elimina la propiedad edad
console.log(persona); */


// Currificación
/* const sumar = (a) => (b) => (c) => a + b + c;
console.log(sumar(2)(3)(4)); // 9 */

/* const multiplicar = (a) => (b) => (c) => a * b * c;
const multiplicarPor2 = multiplicar(2);
const multiplicarPor3 = multiplicar(3);
console.log(multiplicarPor2(3)(4)); // 24
console.log(multiplicarPor3(3)(4)); // 36 */


const filtrarPor = (prop) => (valor) => (obj) => obj[prop] === valor;
const usuarios = [
    { nombre: "Ana", edad: 30 },
    { nombre: "Carlos", edad: 25 },
    { nombre: "Elena", edad: 30 }
];

/* const usuariosFiltrados = usuarios.filter(item => item.edad == 30);
console.log(usuariosFiltrados); */
/* const filtrarPorEdad30 = filtrarPor("edad")(30);
console.log(usuarios.filter(filtrarPorEdad30));
// [{ nombre: "Ana", edad: 30 }, { nombre: "Elena", edad: 30 }]*/


// Descurrificación
/* const sumaNormal = (a, b) => a + b;
const sumaCurried = (a) => (b) => a + b; // función currificada
const sumaNormal2 = (a, b) => sumaCurried(a)(b); // función que descurrificada a sumaCurried
console.log(sumaNormal(2, 3)); // 5
console.log(sumaNormal2(2, 3)); // 5

const persona1 = { nombre: "Ana", edad: 30 };
let {nombre, edad} = persona1; // Desestructuración de las propiedades en variables
console.log(nombre); */


// QUEDA PENDIENTE (THIS)

/* const boton = document.getElementById("boton")
boton.addEventListener("click", () => {    
    "use strict";
    //console.log(this);
    nombre = "Juan";
    console.log(nombre);
    
}) */

// This en Objetos
/* const persona = {
    nombre:"Noelia",
    apellido:"Fernandez",
    darNombre() {
        return (this.nombre + " " + this.apellido).toUpperCase();
    },
    saludar() {
        console.log("Hola, soy " + this.darNombre());
    }
} */

// This en Clases
/* class Persona {
    constructor(valor1, valor2) {
        this.nombre = valor1;
        this.apellido = valor2;
    }
    darNombre() {
        return (this.nombre + " " + this.apellido).toUpperCase();
    }
    saludar() {
        console.log("Hola, soy " + this.darNombre());
    }
}

persona.saludar();
const persona1 = new Persona("Noelia", "Fernandez");
persona1.saludar(); */

// This en Funciones
/* "use strict";
function saludar() {
    console.log(this);
}

saludar(); */


/* const persona = {
    nombre: "Carlos",
    obtenerNombre() {
        console.log(this.nombre);
    }
}; */

/* persona.obtenerNombre(); // funciona
const fn = persona.obtenerNombre;
fn(); // undefined (porque `this` apunta a `window` en modo no estricto 
console.log(persona.obtenerNombre()); // No funciona */

// método bind()
/* const personaje = {dni:11222333, nombre:"Juan Perez"};
const fnBind = persona.obtenerNombre.bind(personaje);
fnBind(); // "Juan Perez" */

// Uso this en arrow functions
const persona = {
    nombre: "Carlos",
    /* obtenerNombre() { // obtenerNombre declarado como función tradicional
        console.log(this.nombre);
    } */
    /* obtenerNombre:() => { // obtenerNombre declarado como función flecha [NO FUNCIONA]
        console.log(this.nombre);
    } */
    obtenerNombre:function() {
        // Opción #1 declarando una arrow function con nombre
        /* const mostrar = () => {
            console.log(this.nombre);
        }
        mostrar(); */

        // Opción #2 declarando y ejecutando una arrow function anónima (solo se ejecuta 1 vez)
        (() => {
            console.log(this.nombre);
        })();
    }
};

//persona.obtenerNombre();

// This en Eventos
const boton = document.getElementById("boton");
/* boton.addEventListener("click", function() {
    console.log(this); // Hace referencia al botón donde se disparó el Evento
}) */
boton.addEventListener("click", () => {
    console.log(this); // Hace referencia al objeto window
})

// This en call, apply y bind
// This en call
/* function saludar() {
    console.log(`Hola, soy ${this.nombre}`);
}

const persona2 = {id:1, nombre:"Juan Perez"}
saludar.call(persona2) */

// This en apply
/* function saludar(ciudad, provincia) {
    console.log(`Hola soy ${this.nombre} y vivo en ${ciudad}, ${provincia}`);
}

//saludar();
const persona2 = {id:1, nombre:"Juan Perez"};
saludar.apply(persona2, ["Palermo", "Buenos Aires", "Argentina"]); */

// This en bind
/* function saludar() {
    console.log(`Hola soy ${this.nombre}`);
}

const persona2 = {id:1, nombre:"Juan Perez"};
saludar.bind(persona2)(); */


// This en Clases #2
class Persona {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        //console.log(`Hola, soy ${this.nombre}`); // [FUNCIONA]
        
        /* function mensaje() {
            console.log(`Hola, soy ${this.nombre}`); // [NO FUNCIONA con función tradicional]
        }
        mensaje(); */
        
        const mensaje = () => {
            console.log(`Hola, soy ${this.nombre}`); // [FUNCIONA]
        }
        mensaje();
    }
}

const p1 = new Persona("Carlos");
console.log(p1.nombre);
p1.saludar(); // undefined