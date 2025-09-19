// localStorage
//localStorage.setItem("nombre", "Jessica");
//localStorage.setItem("edad", 30);
/* localStorage.setItem("casada", true);
let estado = localStorage.getItem("casada") == true ? "Casada" : "Soltera";
console.log("Mi nombre es: " + localStorage.getItem("nombre") + " y mi edad es: " + localStorage.getItem("edad") + " y estoy de " + estado);

console.log(typeof(localStorage.getItem("edad")));
console.log(typeof(localStorage.getItem("casada"))); */

// Qué pasa con los objetos y arrays
// Objetos
/* const producto = {id:1, nombre:"Coca Cola", precio:3500}
localStorage.setItem("producto", JSON.stringify(producto));
let item = JSON.parse(localStorage.getItem("producto"));
console.log("Producto: " + item.nombre + " => Precio: $" + item.precio); */

// Arrays
/* const productos = [
    {id:1, nombre:"Coca Cola", precio:3500}, 
    {id:2, nombre:"Pepsi", precio:3300},
    {id:3, nombre:"Mananos", precio:2500}
];
console.log(productos);

localStorage.setItem("productos", JSON.stringify(productos));
console.log(JSON.parse(localStorage.getItem("productos"))); */


// Indexed DB
// 1. Abrir o crear la base de datos
const request = indexedDB.open("TareasDB", 1);

// 2. Crear almacenes e índices si es una nueva versión
/* request.onupgradeneeded = function(event) {
    const db = event.target.result;
    const store = db.createObjectStore("tareas", { keyPath: "id" });
    store.createIndex("porEstado", "estado"); // índice secundario
}; */
// 3. Agregar datos
/* request.onsuccess = function(event) {
    const db = event.target.result;
    const tx = db.transaction("tareas", "readwrite");
    const store = tx.objectStore("tareas");
    const tareas = [
        { id: 1, titulo: "Estudiar IndexedDB", estado: "pendiente" },
        { id: 2, titulo: "Estudiar JS", estado: "ok" },
        { id: 3, titulo: "Mirar Netflix", estado: "pendiente" }
    ]

    for (const elemento of tareas) {
        store.add(elemento);
    }
    
    console.log("La tarea se agregado correctamente!");
}; */
// Consultar e índices
request.onsuccess = function(event) {
    const db = event.target.result;
    const tx = db.transaction("tareas", "readonly");
    const store = tx.objectStore("tareas");
    const index = store.index("porEstado");
    const solicitud = index.getAll("pendiente");
    solicitud.onsuccess = function() {
        console.log(solicitud.result); // Todas las tareas pendientes
    };
}