// Desestructuración
const usuario = { nombre: "Ana", edad: 25, ciudad: "Madrid" }
/* console.log(usuario.nombre);
console.log(usuario.edad);
let {nombre, edad, ciudad} = usuario;
console.log(nombre);
console.log(edad);
console.log(ciudad); */

// Alias en la desestructuración
/* let {nombre:name, edad:age, ciudad:city, country="España"} = usuario;
console.log(name);
console.log(age);
console.log(city);
console.log(country); */

// Desestructuración en funciones
// Función que recibe un objeto y se accede a las propiedades dentro de la función
/* function mostrarInfo(usuario) {
    console.log(usuario.nombre + " (" + usuario.edad + ")");
} */

// Desestructurar directamente el objeto desde los parámetros
/* function mostrarInfo({nombre, edad}) {
    console.log(nombre + " (" + edad + ")");
}

mostrarInfo(usuario) */

// Anidación en la desestructuración
/* const empleado = {
    nombre: "Carlos",
    puesto: "Desarrollador",
    direccion: {
        ciudad: "Bogotá",
        pais: "Colombia"
    }
};
let {nombre, direccion:{ciudad,pais}} = empleado
console.log(nombre);
console.log(ciudad);
console.log(pais); */

// Desestructuración de arrays
/* const nombres = ["Manuel", "Ana", "Facundo", "Diego", "Natalia"];
const [a1, b1,, c1,, d1="Juan"] = nombres;
console.log(a1);
console.log(b1);
console.log(c1);
console.log(d1); */

// Redefinir variables
/* let x = 5, y = 10;
console.log(x, y); //5 10

[x, y] = [y, x];
console.log(x, y); // 10, 5 */

// Rest operator
/* const numeros = [1, 2, 3, 4, 5, 6, 7];
const [primero, segundo, ...resto] = numeros;
console.log(primero, segundo); // 1 2
console.log(resto); // [3, 4, 5] */

// Fechas en JS
// Crear una fecha actual
const fechaActual = new Date();
console.log(fechaActual);
// Crear una fecha a partir de parámetros
/* const fechaNavidad = new Date(2025, 11, 25, 8, 30, 0);
console.log(fechaNavidad); */
// Crear una fecha en formato ISO YYYY-MM-DDTHH:MM:SS
/* const fechaNavidad2 = new Date("2025-12-25T08:30:00");
console.log(fechaNavidad2);
const fechaActual2 = new Date(1756851062880);
console.log(fechaActual2);
console.log("Día:", fechaActual.getDate());
console.log("Mes:", (fechaActual.getMonth()+1));
console.log("Año:", fechaActual.getFullYear());
console.log("Hora:", fechaActual.getHours());
console.log("Minutos:", fechaActual.getMinutes());
console.log("Segundos:", fechaActual.getSeconds());
console.log(fechaActual.toLocaleString("es-AR")); */

// Calcular fecha de cumpleaños
/* const fechaSM = new Date("2025-12-25");
const diferencia = fechaSM.getTime() - fechaActual.getTime();
const dias = Math.round(diferencia / (1000 * 60 * 60 * 24));
console.log("Faltan " + dias + " días para Navidad!"); */


// localStorage y sessionStorage (son lo mismo, la diferencia es la persistencia)
// localStorage => los valores persisten hasta que se elimine el cache del navegador
// sessionStorage => los valores dejan de existir cuando se cierra la pestaña o el navegador

// Crear una localStorage
/* localStorage.setItem("nombre", "Facundo")
localStorage.setItem("apellido", "Daddese")
localStorage.setItem("edad", 25)
localStorage.setItem("soltero", true) */
//sessionStorage.setItem("nombre", "Juan Perez")

// Modificar localStorage
//localStorage.setItem("nombre", "Diego"); // Si no existe te la crea, y si existe te lo pisa

// Acceder a las localStorage
/* console.log("Nombre: " + localStorage.getItem("nombre"));
console.log("Apellido: " + localStorage.getItem("apellido"));
console.log("Edad: " + localStorage.getItem("edad"));
console.log("Soltero?: " + localStorage.getItem("soltero")); */

// Eliminar localStorage
//localStorage.removeItem("soltero");

// Eliminar todas las localStorage
//localStorage.clear(); // Barre con todas las localStorage

// Creo un objeto
/* const bebida = {id:1, nombre:"Coca Cola", precio:3000};
const bebidas = [
    {id:1, nombre:"Coca Cola", precio:3000},
    {id:2, nombre:"Pepsi", precio:2800}
]
localStorage.setItem("bebida", JSON.stringify(bebida)); // Se usa JSON.stringify() para cualquier tipo de variable que no sea un sstring
localStorage.setItem("bebidas", JSON.stringify(bebidas)); // Se usa JSON.stringify() para cualquier tipo de variable que no sea un sstring

// Quiero recuperar el objeto
console.log(JSON.parse(localStorage.getItem("bebida")));
// Quiero recuperar el array
console.log(JSON.parse(localStorage.getItem("bebidas"))); */

//console.log(fechaActual.toJSON());


// Parámetros Rest y Operador Spread
//const numeros = [10, 20, 30, 40];

// función tradicional
/* function sumar(a=0, b=0, c=0) {
    return a + b + c
} */

// utilizo el operador rest para capturar todos los parámetros variables que puede tener mi función
/* function sumar(...numeros) {
    return numeros.reduce((acum, item) => acum += item, 0)
}

let resultado = sumar(10, 10);
console.log(resultado); */

// Primer parámetro es fijo, el resto es guardado en un Array
/* function mostrarNombres(primerNombre, segundoNombre, ...otrosNombres) {
    console.log(`Primer nombre: ${primerNombre}`);
    console.log(`Segundo nombre: ${segundoNombre}`);
    console.log(otrosNombres);
    console.log(`Otros nombres: ${otrosNombres.join(', ')}`);
}
mostrarNombres("Ana", "Luis", "Carlos", "María", "Juan");
// Primer nombre: Ana
// Otros nombres: Luis, Carlos, María */


// Uso de rest en clases y métodos
/* class Calculadora {
    static multiplicar(factor, ...numeros) {
        return numeros.map(num => num * factor);
    }
}

console.log(Calculadora.multiplicar(3, 3, 4, 5)); */


// Operador Spread
/* function sumar(a, b, c) {
    return a + b + c;
}
const numeros = [3, 5, 7, 9];
console.log(sumar(...numeros)); // 15 */

// Crear un nuevo objeto u array
/* let nombre1 = "Diego Prieto";
let nombre2 = nombre1; // Variable por copia (son independientes, esto pasa en las variable del tipo primitivas (string, numbers, boolean))
nombre1 = "Juan Perez";
console.log(nombre1);
console.log(nombre2); */

/* const bebida = {id:1, nombre:"Coca Cola", precio:3000};
const bebida2 = bebida; // No es la copia de la variable bebida, sino la referencia del objeto original
bebida.precio = 5000;
console.log(bebida);
console.log(bebida2); // son iguales porque tengo la referencia
const bebida3 = {imagen:"gaseosa1.jpg", ...bebida, id:20, precio:6000, categoria:"gaseosas"}; // Creo un nuevo objeto con las mismas propiedades del objeto original
//bebida3.precio = 1500;
console.log(bebida3);
const nombres = {nombre:"Diego", apellido:"Prieto"};
const direccion = {nombreCalle:"Av. San Martin", alturaCalle:1500, ciudad:"CABA"};
const persona = {...nombres, ...direccion};
console.log(persona); */

/* const bebidas = [
    {id:1, nombre:"Coca Cola", precio:3000},
    {id:2, nombre:"Pepsi", precio:2800}
]
const bebidas2 = bebidas; // No es la copia, es la referencia del array original
bebidas.push({id:3, nombre:"Seven Up", precio:2700});
console.log(bebidas);
console.log(bebidas2);
const bebidas3 = [...bebidas]; // Crear un nuevo array con los elementos del array bebida
bebidas3.push({id:4, nombre:"Sprite", precio:2800}); 
console.log(bebidas3);
bebidas2[1].precio = 5000 */

// Concatenación de arrays
/* const gatos = ["Amy", "Benita"];
const perros = ["Mora", "Tomás"];
const mascotas1 = gatos.concat(perros); // utlizar el método concat de arrays
console.log(mascotas1);
const mascotas2 = [...gatos, ...perros]; // utiliza el operador spread para desparrarmar los elementos de ambos arrays
console.log(mascotas2); */

// Operador spread
//const numeros = [3, 5, 7, 9];
/* const numeros = [3, 5, 7, 9];
let [primero, segundo, ...resto] = numeros;
console.log(primero);
console.log(segundo);
console.log(resto); */


// Variable local, bloque o global
let nombre = "Ana"; // Variable global

/* function saludar() {
    console.log("Hola, " + nombre);
} */

/* function saludar() {
    let nombre = "Juan"; // variable local (el ámbito o scope de esta variable solo es válidad dentro de la función)
    console.log("Hola, " + nombre);
}

saludar(); // Hola, Ana
console.log(nombre); // Me tira error porque estoy queriendo acceder a una variable local */

/* nombre = "Luis"; // Modificación de la variable global
saludar(); // Hola, Luis */

/* for (let i=0; i<10; i++) {
    let valor = i * 2; // variable local o de bloque, solamente en este ámbito vamos a poder acceder
    console.log(valor);
}

console.log("Valor: " + valor); // Me tira error porque estoy queriendo acceder a una variable local o de bloque */


// Closure
/* function crearUsuario(nombre) {
    let saldo = 2000; // Variable privada dentro del closure
    return {
        mostrarSaldo: function() {
            console.log(`${nombre} tiene un saldo de $${saldo}`);
        },
        depositar: function(cantidad) {
            saldo += cantidad;
            console.log(`Depósito exitoso. Nuevo saldo: $${saldo}`);
        }
    };
}

const usuario1 = crearUsuario("Ana");
usuario1.mostrarSaldo(); // Ana tiene un saldo de $1000
usuario1.depositar(500); // Depósito exitoso. Nuevo saldo: $1500
usuario1.mostrarSaldo(); // Ana tiene un saldo de $1500
console.log(usuario1.saldo); // undefined (saldo es privado) */

// Funciones que recuerdan valores
/* function crearContador() {
    let contador = 0; // Variable que persiste dentro del closure
    return function() {
        contador++;
        console.log(`Contador: ${contador}`);
    };
}

const incrementar = crearContador();
incrementar(); // Contador: 1
incrementar(); // Contador: 2
incrementar(); // Contador: 3 */


/* function contarClicks() {    
    let clicks = 0;
    return function() {
        clicks++;
        console.log(`Botón presionado ${clicks} veces`);
    };
}

const boton = document.getElementById("boton");
const manejarClick = contarClicks();
boton.addEventListener("click", manejarClick); */


// Creando funciones con new Function
/* const suma = new Function("a", "b", "return a + b");
console.log(suma(10, 5)); // 15

const saludar = new Function("return 'Hola Chicos!'");
console.log(saludar()); */

const calcularArea = new Function("base", "altura", `
let area = base * altura;
return 'El área es ' + area;
`);
console.log(calcularArea(5, 10)); // "El área es 50"