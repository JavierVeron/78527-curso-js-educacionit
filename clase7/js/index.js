// Decoradores
function logExecution(fn) {
    return function (...args) {
        console.log(`Ejecutando ${fn.name} con argumentos:`, args);
        const result = fn(...args);
        console.log(`Resultado:`, result);
        return result;
    };
}

/* function suma(a, b) {
return a + b;
}

const sumaDecorada = logExecution(suma);
sumaDecorada(4, 6); */

/* const consumirAPI = async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    
    return data;
}

const consumirAPIDecorada = logExecution(consumirAPI);
consumirAPIDecorada(); */


/* const requireAdmin = (_, key, descriptor) => ({...descriptor, value(...args) {
    return this.isAdmin ? descriptor.value.apply(this, args) : console.log(`Acceso denegado a ${key}`);
}});

class Usuario {
    constructor(nombre, isAdmin) {
        this.nombre = nombre;
        this.isAdmin = isAdmin;
    }

    @requireAdmin
    eliminarUsuario() {
        console.log(`${this.nombre} ha eliminado un usuario.`);
    }
}

const usuario1 = new Usuario("Juan", false);
const admin = new Usuario("Ana", true);
usuario1.eliminarUsuario(); // Acceso denegado
admin.eliminarUsuario(); // Ana ha eliminado un usuario. */


// Métodos call, apply y bind
// Call (espera una cantidad de parámetros específica)
/* function saludar() {
    console.log(`Hola, soy ${this.nombre}`);
}

//saludar(); // No funciona porque no tengo la propiedad nombre
const usuario = { nombre: "María" };
saludar.call(usuario); // "Hola, soy María" */

/* function presentar(cargo, empresa) {
    console.log(`${this.nombre} trabaja como ${cargo} en ${empresa}`);
}
    
const persona = { nombre: "Carlos" };
presentar.call(persona, "Desarrollador", "Google"); */

// Apply (espera una array y en el mismo podemos variar la cantidad de parámetros)
/* function presentar(cargo, empresa) {
    console.log(`${this.nombre} trabaja como ${cargo} en ${empresa}`);
}

const persona = { nombre: "Carlos" };
presentar.apply(persona, ["Desarrollador", "Google"]); */

/* let resultado1 = Math.max(10, 30, 15, 60, 70);
//let resultado2 = Math.max([10, 30, 15, 60, 70]);
let resultado2 = Math.max.apply(null, [10, 30, 15, 60, 70]);
console.log("Máx (original):", resultado1);
console.log("Máx (con call):", resultado2); */

/* const usuario1 = {
    nombre: "Elena", // propiedades (variables)
    edad: 30,
    saludar() { // métodos (funciones)
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años`);
    }
};

//usuario1.saludar();
const usuario2 = { nombre: "Pedro", edad: 25 };
usuario1.saludar.call(usuario2); // "Hola, soy Pedro y tengo 25 años" */

/* function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

function Empleado(nombre, edad, puesto) {
    Persona.call(this, nombre, edad);
    this.puesto = puesto;
}

const empleado = new Empleado("Lucas", 28, "Ingeniero");
console.log(empleado); // { nombre: "Lucas", edad: 28, puesto: "Ingeniero" } */

// Bind
/* const usuario = {
    nombre: "Ana",
    saludar() {
        console.log(`Hola, soy ${this.nombre}`);
    }
};

const usuario2 = {
    nombre:"Juan Perez"
}

//usuario.saludar();
const saludo = usuario.saludar.bind(usuario2);
saludo(); // "Hola, soy Ana" */


// Funciones flecha o arrow function
/* const saludar = () => {
    console.log("Buenas tardes gente! Estamos en Educación IT");
}

saludar(); */

/* class Usuario {
    constructor(nombre) {
        this.nombre = nombre;
    }

    saludar = () => console.log(`Hola, soy ${this.nombre}`);
}

const usuario = new Usuario("Ana");
usuario.saludar(); // "Hola, soy Ana" */


/* setTimeout(() => console.log("Hola después de 2 segundos"), 2000);

const numeros = [1, 2, 3, 4];
const cuadrados = numeros.map(n => n * n);
console.log(cuadrados); // [1, 4, 9, 16] */

/* const obj = {
    nombre: "Juan",
    saludar: () => console.log(`Hola, soy ${this.nombre}`) // ❌ this es undefined
};
obj.saludar(); // "Hola, soy undefined"
console.log(obj.nombre); */

// IFE
/* (function() {
    console.log("Esta función se ejecuta inmediatamente con function");
})();

(() => {
    console.log("Esta función se ejecuta inmediatamente con función flecha");
})(); */

// IFE con parámetros
/* (function(nombre) {
    console.log(`Hola, ${nombre}!`);
})("Ana") */

/* "use strict";
x = 10; // ❌ Error: x no está declarada
console.log(x); */

/* "use strict";
const persona = { nombre: "Ana", nombre: "Luis" };
console.log(persona); */

/* "use strict";
let let = 5; //  */


/* "use strict";
function mostrar() {
    console.log(this); // undefined en lugar del objeto global
}
mostrar(); */


// Objetos (Prototype)
/* fetch("https://jsonplaceholder.typicode.com/users")
.then(response => {
    console.log(response);

    return response.json();
})
.then(data => {
    console.log(data);
}) */

const persona = {
    nombre:"Juan",
    saludar() {
        console.log(`Hola, soy ${this.nombre}`);
    }
};

//console.log(persona);
/* const usuario = Object.create(persona);
console.log(usuario);
usuario.nombre = "Ana";
usuario.saludar(); // "Hola, soy Ana" */
/* console.log(usuario.__proto__ === persona); // true
console.log(Object.getPrototypeOf(usuario)); // persona */

/* function Persona(nombre) {
    this.nombre = nombre;
    //this.saludar = () => {
        //console.log("Hola, " + this.nombre);
    //}
}

Persona.prototype.saludar = function() {
    console.log(`Hola, soy ${this.nombre}`);
}; */

/* const juan = new Persona("Juan");
console.log(juan);
juan.saludar(); // "Hola, soy Juan" */

/* function Estudiante(nombre, carrera) {
    Persona.call(this, nombre); // Llama al constructor de Persona
    this.carrera = carrera;
}

Estudiante.prototype = Object.create(Persona.prototype);
Estudiante.prototype.constructor = Estudiante;
Estudiante.prototype.estudiar = function() {
    console.log(`${this.nombre} estudia ${this.carrera}`);
};

const pedro = new Estudiante("Pedro", "Ingeniería");
console.log(pedro);
pedro.saludar(); // "Hola, soy Pedro"
pedro.estudiar(); // "Pedro estudia Ingeniería" */

// Clases
/* class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre; // propiedades (variables)
        this.edad = edad;
    }

    saludar() { // método (funciones)
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
    }
}

const ana = new Persona("Ana", 25);
ana.saludar(); // "Hola, soy Ana y tengo 25 años."
const diego = new Persona("Diego Prieto", 30);
diego.saludar(); */


// Métodos estáticos (no es necesario instanciar)
/* class Utilidades {
    constructor(valor) {
        this.valor = valor
    }

    sumaConValor(a, b) {
        return this.valor + a + b;
    }

    static sumar(a, b) { // método estático (no hace falta instanciar)
        return a + b;
    }
}

console.log(Utilidades.sumar(3, 5)); // 8
const utils = new Utilidades(100);
console.log(utils.sumaConValor(3, 5)); */


// Getters y Setters
/* class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this._edad = edad;
    }
    get edad() { return this._edad * 2; } // getter
    set edad(nuevaEdad) { // setter
        nuevaEdad > 0 ? this._edad = nuevaEdad : console.log("La edad debe ser un número positivo.");
    }
}

const juan = new Persona("Juan", 30);
console.log(juan);
juan.edad = -10;
console.log(juan.edad);
juan.edad = 35;
console.log(juan.edad); */

// Ejemplo de getter y setter
/* class Circulo {
    constructor(radio) {
        this.radio = radio;
    }
    get diametro() {
        return this.radio * 2;
    }
    get area() {
        return Math.PI * this.radio ** 2;
    }
}

const c = new Circulo(5);
console.log(c.diametro); // 10
console.log(c.area); // 78.54 */

/* let mensaje = "hola";
console.log(mensaje.length); */

/* class CuentaBancaria {
    constructor(saldo) {
        this._saldo = saldo;
    }
    get saldo() {
        return `$${this._saldo}`;
    }
    set saldo(nuevoSaldo) {
        if (nuevoSaldo >= 0) {
            this._saldo = nuevoSaldo;
        } else {
            console.log("Error: El saldo no puede ser negativo.");
        }
    }
}

const cuenta = new CuentaBancaria(1000);
console.log(cuenta.saldo); // "$1000"
cuenta.saldo = -500; // "Error: El saldo no puede ser negativo."
cuenta.saldo = 500; // "Error: El saldo no puede ser negativo."
console.log(cuenta.saldo); // "$500" */

// Clases con método estáticos
/* class Configuracion {
    static _modo = "ligero";
    static get modo() {
        return this._modo;
    }
    static set modo(nuevoModo) {
        if (["ligero", "oscuro"].includes(nuevoModo)) {
            this._modo = nuevoModo;
        } else {
            console.log("Modo no válido.");
        }
    }
}

console.log(Configuracion.modo); // "ligero"
Configuracion.modo = "oscuro";
console.log(Configuracion.modo); // "oscuro"
Configuracion.modo = "azul"; // "Modo no válido. */


// Herencia en Clases
/* class Persona {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        console.log(`Hola, soy ${this.nombre}`);
    }
}

class Estudiante extends Persona {
    constructor(nombre, carrera) {
        super(nombre);
        this.carrera = carrera;
    }
    //saludar() { //pisar el método heredado de mi clase padre
        //console.log(`Hola, soy ${this.nombre} [estudiante]`);
    //}
    estudiar() {
        console.log(`${this.nombre} estudia ${this.carrera}`);
    }
}

const maria = new Estudiante("María", "Matemáticas");
maria.saludar();
maria.estudiar(); */


/* class Profesor extends Persona {
    saludar() {
        super.saludar();
        console.log("Soy profesor.");
    }
}

const ana = new Profesor("Ana");
ana.saludar();
// "Hola, soy Ana"
// "Soy profesor." */


// Propiedades estáticas
/* class Config {
    constructor() {
        this.version2 = "2.0.0"; // propiedad instanciable
    }
    static version = "1.0.0"; // propiedad estática
}

//Config.version = "2.0.0";
console.log(Config.version); // "1.0.0"
const nuevaVersion = new Config();
console.log(nuevaVersion.version2); */

// Se pueden tener datos compartidos entre instancias
class Usuario {
    static totalUsuarios = 0;
    constructor(nombre) {
        this.nombre = nombre;
        Usuario.totalUsuarios++; // Incrementa la propiedad estática
    }
    static obtenerTotalUsuarios() {
        return `Usuarios creados: ${this.totalUsuarios}`;
    }
}
/* new Usuario("Ana");
new Usuario("Pedro");
console.log(Usuario.obtenerTotalUsuarios()); // "Usuarios creados: 2" */

function saludar() {
    alert("Hola!")
}


// DOM
const boton = document.getElementById("boton");
const usuarios = document.getElementById("usuarios");
const producto = {id:1, nombre:"Coca Cola", precio:3000};
//console.log(boton);
boton.className = "btn btn-danger";
boton.onclick = () => {
    new Usuario("");
    usuarios.innerHTML = Usuario.obtenerTotalUsuarios();
    //usuarios.innerHTML = producto.nombre + " $" + producto.precio
}

usuarios.innerHTML = Usuario.obtenerTotalUsuarios(); // Se va a ejecutar 1 vez