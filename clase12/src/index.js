// Comprobación de los Tipos Primitivos
/* let valor1:string = "Leo Messi"
let valor2:number = 10
console.log(valor1 + " y es el " + valor2); */
// Comprobación de las cabeceras de las funciones
/* const sumar: (n1: number, n2: number) => number = function (n1, n2) {
    return n1 + n2;
};

let resultado = sumar(10, 20);
console.log("La suma es: " + resultado); */
// Ejemplo
/* const buscarReemplazar: (cadena:string, busqueda:string, reemplazar:string) => string = function (cadena, busqueda, reemplazar) {
    return cadena.replaceAll(busqueda, reemplazar);
}

let contacto:string = "Diego; Prieto; diegop@gmail.com; 11222333; CABA; Buenos Aires";
let resultado:string = buscarReemplazar(contacto, ";", ",");
console.log(resultado); */
// Comprobación de propiedades de objetos (Interfaces)
/* interface Post {
    title: string;
    body: string;
    year: number
}

const miPost: Post = {
    body: "Curso de JS Avanzando.",
    title: "En este curso veremos cosas avanzadas de JS.",
    year: 2025
}

console.log(miPost.body + " " + miPost.title + " (" + miPost.year + ")"); */
// Tipos genéricos
/* async function loadResource<ResultType>(path: string): Promise<ResultType> {
    const response = await fetch(`https://jsonplaceholder.typicode.com/posts${path}`);
    return response.json();
}

loadResource("/3")
.then(result => {
    console.log(result);
}) */
// Tipos compuestos
// Arrays
/* let numeros: number[] = [1, 2, 3];
let palabras: Array<string> = ["uno", "dos"]; */
// Tuplas
/* let coordenada: [number, number, string] = [10, 20, "30"]; */
// Unión de Tipos
/* let id: string | number;
id = "ABC123";
id = 456; */
// Literales
/* let direccion: "izquierda" | "centro" | "derecha";
direccion = "izquierda"; // válido
//direccion = "arriba"; // error
direccion = "centro"; // error */
// Enum
/* enum Estado {
    Activo,
    Inactivo,
    Suspendido
}
let estadoActual: Estado = Estado.Inactivo; */
// Any
/* let dato: any = true
dato = 42; */
// Unkown
/* let valor: unknown = "hola";
if (typeof valor === "string") {
    console.log(valor.toUpperCase());
} */
// Alias de Tipos
/* type UsuarioID = string | number;
let id: UsuarioID = "ABC123"; */
// Intersección de Tipos
/* type Persona = { nombre:string, apellido:string};
type Empleado = { salario:number, empresa:string };
type Trabajador = Persona & Empleado;
let trabajador1: Trabajador = {
    nombre: "Ana",
    apellido: "García",
    salario: 50000,
    empresa: "Google"
};
console.log(trabajador1); */
// Comprobación de funciones
/* function saludar(nombre: string): string {
    return `Hola, ${nombre}`;
}

console.log(saludar("Juan")); */
/* function buscarReemplazar(cadena:string, busqueda:string, reemplazar:string): string {
    return cadena.replace(busqueda, reemplazar);
} */
/* let resultado = buscarReemplazar("Inicio;La Empresa;Servicios;Contacto", ";", " / ");
console.log(resultado); */
// Funciones anónimas y funciones flechas (arrow functions)
/* const sumar = (a: number, b: number): number => a + b;
console.log(sumar(20, 50)); */
// Tipado de funciones
/* type OperacionBinaria = (a: number, b: number) => number;
const multiplicar: OperacionBinaria = (x, y) => x * y */
// Parámetros opcionales (se utiliza el operador nullish (solo considera valores no válido a los "null" o "undefined"))
/* function saludar(nombre?: string): void {
    console.log(`Hola ${nombre ?? "visitante"}`);
}

//let valor; // variable undefined (no tiene un valor definido)
saludar("") */
// Rest Parameters
/* function sumarTodo(...numeros: number[]): number {
    return numeros.reduce((total, n) => total + n, 0);
}

//const numeros = [10, 20, 30, 40];
console.log(sumarTodo(1, 2, 3)); */
// Repaso del método de array: Reduce 
/* const productos = [
    {id:1, nombre:"Coca", precio:5000, stock:2},
    {id:2, nombre:"Pepsi", precio:4000, stock:3},
    {id:3, nombre:"Manaos", precio:3000, stock:4}
]
let total = productos.reduce((acum, item) => acum += item.precio * item.stock , 0)
console.log("Suma Total: " + total); */
// Sobrecarga de funciones
/* function mostrar(valor: string): void;
function mostrar(valor: number): void;
function mostrar(valor: any): void {
    console.log(valor);
}

mostrar("hola") */
// Funciones genéricas
/* function identidad<T>(valor: T): T {
    return valor;
}
let resultado = identidad<string>("texto"); // resultado es string
let resultado2 = identidad<number>(123); // resultado2 es number
console.log(resultado, resultado2); */
// Funciones como parámetros (similar el concepto de Funciones de Segundo Orden)
/* function procesar(dato: string, callback: (valor: string) => void): void {
    callback(dato.toUpperCase());
}
procesar("hola", (val) => console.log(val)); */
// Crear objetos tipados
/* function crearUsuario(nombre:string, email:string, edad:number): {nombre:string, email:string, edad:number} {
    return { nombre, email, edad };
}

const usuario = crearUsuario("Camila Molina", "cammolina@gmail.com", 23);
console.log(usuario); */
// Estructura y abstracción
// TypeGuards => Varios tipos como parámetros
/* function imprimir(valor: string | number) {
    if (typeof valor === "string") {
        console.log(valor.toUpperCase());
    } else {
        console.log(valor.toFixed(2));
    }
}

imprimir("Curso de JS")
imprimir(12123.214323432) */
// Typeguards con in
/* type Usuario = { nombre: string };
type Admin = { nombre: string; permisos: string[]}; */
/* function mostrar(u: Usuario | Admin) {
    if ("permisos" in u) {
        console.log("Es admin:", u.permisos);
    } else {
        console.log("Es usuario:", u.nombre);
    }
}

mostrar({nombre:"Antonia", permisos:["Leer", "Escribir", "Borrar"]})
mostrar({nombre:"Carlos"}) */
// TypeGuards personalizados
/* function esAdmin(user: any): user is Admin {
    return user.permisos !== undefined;
}

const usuario = esAdmin({nombre:"Juan", permisos:["Leer", "Escribir", "Borrar"]})
console.log(usuario); */
// neverType
/* function lanzarError(mensaje: string): never {
    throw new Error(mensaje);
}
function bucle(): never {
    while (true) {}
}

//lanzarError("123")
bucle() */
// Tipos condicionales
/* type EsString<T> = T extends string ? "sí" : "no";
type Test1 = EsString<string>; // "sí"
type Test2 = EsString<number>; // "no"
let valor:Test1 = "sí"
console.log(valor); */
// typeof
/* const config = {
    puerto: 3000,
    baseURL: "https://api.com"
};
type Config = typeof config
let prueba:Config = {puerto:10, baseURL:"www.google.com"};
console.log(prueba); */
// keyof
/* type Usuario = { id: number, nombre: string };
type Claves = keyof Usuario; // "id" | "nombre"
let user2:Claves = {id:1, nombre:"Juan"};
console.log(user2); */
// Utility Types
/* interface Usuario {
    id: number;
    nombre: string;
    correo: string;
}
type UsuarioParcial = Partial<Usuario>;
type UsuarioSoloID = Pick<Usuario, "id">;
const user:UsuarioSoloID = {id:1};
console.log(user); */
// POO de Clases
// Herencia 
var Animal = /** @class */ (function () {
    function Animal(nombre) {
        this.nombre = nombre;
    }
    Animal.prototype.hablar = function () {
        console.log("".concat(this.nombre, " hace un sonido"));
    };
    return Animal;
}());
var perro = new Animal("Firulais");
perro.hablar(); // Firulais hace un sonido
