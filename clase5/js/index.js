const socket = new WebSocket("https://echo.websocket.org/");

// Open (Abrimos conexión)
/* socket.addEventListener('open', () => {
    console.log('Conexión establecida');
}); */

// Recibiendo mensaje
/* socket.addEventListener('message', (event) => {
    //console.log(event);
    console.log('Mensaje recibido:', event.data);
}); */

// Para verificar si hay un error
/* socket.addEventListener('error', (error) => {
    console.error('Error en WebSocket:', error);
}); */

// Para enviar un mensaje
//socket.send('Hola Servidor!');
/* const mensaje = { tipo: 'saludo', contenido: '¡Hola!' };
socket.send(JSON.stringify(mensaje)); */


// Close (cancelamos conexión)
/* socket.addEventListener('close', () => {
    console.log('Conexión cerrada');
}); */
//socket.close(1000, 'Cierre normal');

// Tipos de Datos y Estructuras básicas
/* let numero = 10.8
numero = Math.round(numero);
console.log(numero);

let nombre = "Facundo"
nombre = nombre.toUpperCase();
console.log(nombre); */

// Number
// Números enteros y decimales
/* let entero = 42; // integer
let decimal = 3.14; // float
let entero2 = "42";
let decimal2 = "3.14";
console.log(entero); // Salida: 42
console.log(decimal); // Salida: 3.14
console.log(entero2); // Salida: 3.14
console.log(decimal2); // Salida: 3.14

// typeof => nos permite saber que tipo de dato es la variable
console.log(typeof entero); // Salida: 42
console.log(typeof decimal); // Salida: 3.14

// Valores especiales: Infinity y -Infinity
let infinitoPositivo = 1 / 0;
let infinitoNegativo = -1 / 0;
console.log(infinitoPositivo);
console.log(infinitoNegativo);

// NaN (Not-a-Number)
let resultadoInvalido = "texto" * 2;
console.log(resultadoInvalido); // Salida: NaN

// Verificación de NaN usando isNaN()
console.log(isNaN(resultadoInvalido)); // Salida: true
console.log(Number.isInteger(10)); // Salida: true
console.log(!Number.isInteger(10.5)); // Salida: true */

// Operaciones matemáticas
/* let potencia = 2 ** 3;
console.log(potencia); */

// Número aleatorios
//const numeroRandom = Math.random()
//console.log(numeroRandom);

// Como puedo generar un número aleatorio en 0 y 10
/* const numeroRandom = Math.round(Math.random() * 10); // Redondear un número entre 0 y 10
const numeroRandom2 = Math.round(Math.random() * 9) + 1; // Redondear un número entre 1 y 10
console.log(numeroRandom);
console.log(numeroRandom2);
const numRnd = Math.random() * 10;
const redondeo1 = Math.round(numRnd); // Redondea 0.5 para arriba
const redondeo2 = Math.ceil(numRnd);
const redondeo3 = Math.floor(numRnd);
console.log("Número Random:", numRnd);
console.log("Round:", redondeo1);
console.log("Ceil:", redondeo2);
console.log("Floor:", redondeo3); */

// Conversión de números
/* let peso = parseFloat(prompt("Ingrese su Peso:"));
let altura = parseFloat(prompt("Ingrese su Altura:"));
console.log(typeof peso);
console.log(typeof altura);
let imc = peso / (altura ** 2);
console.log("IMC: " + imc.toFixed(2) + "%"); */

// Strings
/* let nombre = " Juan ";
let apellido = "Perez"
// Concatenación de strings y variables
let mensaje = "Hola, " + nombre + " " + apellido + "!"; 
// Plantilla literal o template strings => Nos permite mechar variables js en un string
let mensaje2 = `Hola, ${nombre} ${apellido.toUpperCase()}!`;
console.log(mensaje);
console.log(mensaje2);
console.log(nombre.trim().length); */

// Estructuras de Datos y manipulación
// Objetos
const bebida = {id:1, nombre:"Coca Cola", precio:3000};
// Arrays
// Método básicos de Arrays
/* const bebidas = ["Coca Cola", "Pepsi", "Coca Cola Zero", "Pepsi Max"];
console.log(bebida.nombre);
console.log(bebidas[bebidas.length-1]);
bebidas.push("Sprite"); // Agrega un elemento al final
console.log(bebidas);
const elemento = bebidas.pop(); // Elimina y devuelve el último elemento
console.log(bebidas);
console.log(elemento);
bebidas.unshift("Seven Up"); // Agrega un elemento al principio
console.log(bebidas);
const elemento2 = bebidas.shift(); // Elimina y devuelve el primer elemento
console.log(bebidas);
console.log(elemento2); */

// Método de búsqueda y transformación
const productos = [
    {id:1, nombre:"Coca Cola", precio:3000, stock:2}, //6000
    {id:2, nombre:"Pepsi", precio:2800, stock:2}, //5600
    {id:3, nombre:"Coca Cola Zero", precio:3200, stock:2}, //6400
    {id:4, nombre:"Pepsi Max", precio:3000, stock:2} //6000
]
//let producto = productos.find(item => item.id == 3);
//let producto = productos.find(item => item.nombre.toUpperCase() == "PEPSI");
/* let producto = productos.find(item => item.precio > 2800);
console.log(producto); */

/* const productos_3000 = productos.filter(item => item.precio > 2800);
const productos_3001 = productos.filter(item => item.id != 3);
const productos_3002 = productos.includes("Pepsi"); // Solo funciona en un array simple
const productos_3003 = productos.some(item => item.nombre == "Pepsi"); // Acá funciona con some

console.log(productos_3000);
console.log(productos_3001);
console.log(productos_3002);
console.log(productos_3003); */

// Ordenación y reducción
// Sort ordena los elementos de un array (es destructivo, modifica el array original)
/* productos.sort((a, b) => { // orden por nombre ascendente
    if (a.nombre > b.nombre) {
        return 1
    } else if (a.nombre < b.nombre) {
        return -1
    } else {
        return 0
    }
}) */

/* productos.sort((a, b) => { // orden por precio descendente
    if (a.precio > b.precio) {
        return -1
    } else if (a.precio < b.precio) {
        return 1
    } else {
        return 0
    }
}) */

// Reverse => Invierte el orden de los elementos
//productos.reverse();

// Reduce => Realizar calculos matemáticos y devuelve un único valor
/* const sumaTotal = productos.reduce((acumulador, item) => acumulador += item.precio * item.stock, 0); //24000
console.log(sumaTotal); */


// Distintas formas de recorrer un array
// Opción #1 => con FOR
/* for (let i=0; i<productos.length; i++) {
    console.log(productos[i].nombre + " $" + productos[i].precio);
} */

// Opción #2 => For..of
/* for (const elemento of productos) {
    console.log(elemento.nombre + " $" + elemento.precio);
} */

// Opción #3 => Método foreach
productos.forEach(item => {
    console.log(item.nombre + " $" + item.precio);
})

// Objeto Iterator
/* const iterable = {
    data: [10, 20, 30],
    [Symbol.iterator]() {
        let index = 0;
        return {
            next: () => ({
                value: this.data[index],
                done: index++ >= this.data.length
            })
        };
    }
};

for (const value of iterable) {
    console.log(value); // 10, 20, 30
} */

// Strings
/* const texto = "Hola";
for (const letra of texto) {
    console.log(letra); // H, o, l, a
} */

// Set => Es un array que no permite valor duplicados
/* const conjunto = new Set([1, 2, 2, 3, 4, 4, 4, 5]);
for (const num of conjunto) {
    console.log(num); // 1, 2, 3
} */

// Map => Es un array donde los elementos estan conformados por clave y valor
/* const mapa = new Map([
    ["a", 1],
    ["b", 2]
]);
for (const [clave, valor] of mapa) {
    console.log(clave, valor); // a 1, b 2
} */


// Colecciones y objetos
/* const usuario = {
    nombre: "Ana",
    edad: 25,
    activo: true
};
console.log(usuario.nombre); // "Ana
usuario.nombre = "Diego";
usuario.apellido = "Prieto";
console.log(usuario.nombre + " " + usuario.apellido);
console.log(usuario); */

// Map
/* const mapa = new Map();
mapa.set("nombre", "Carlos");
mapa.set("numero", 10);
console.log(mapa.get("nombre")); // "Carlos"
console.log(mapa);
console.log(mapa.size); // 2
mapa.delete("numero");
console.log(mapa.has("nombre")); */

// Set
/* const conjunto = new Set();
conjunto.add(1);
conjunto.add(2);
conjunto.add(3);
conjunto.add(2); // Ignorado, ya existe
conjunto.add(3); // Ignorado, ya existe
conjunto.add(3); // Ignorado, ya existe
console.log(conjunto); // Set { 1, 2, 3 }
conjunto.delete(3);
console.log(conjunto);
conjunto.clear();
console.log(conjunto); */

// Objects, entries, keys y values
console.log(Object.entries(productos[0]));
console.log(Object.keys(productos[0]));
console.log(Object.values(productos[0]));
