// Manejo de archivos y datos binarios
// Unidades de Medida de almacenamiento
/* 8 bits => 1 byte 
1024 bytes => 1 kbyte
1024 kbytes => 1 Megabyte
1024 Megabytes => 1 Gigabyte
1024 Gigabytes => 1 Terabyte
1024 Terabytes => 1 Petabyte */

// Crear un arrayBuffer
/* const buffer = new ArrayBuffer(32); // Reserva 16 bytes en memoria
console.log(buffer);
console.log(buffer.byteLength); // 32 */

/* const buffer = new ArrayBuffer(8);
const intView = new Int32Array(buffer);
console.log(buffer);
console.log(intView);
intView[0] = 42;
console.log(intView[0]); // 42
console.log(intView[1]); // 0 */

// Crear un Blob a partir de datos binarios
/* const blob = new Blob(["Hola, mundo"], { type: "text/plain" });
console.log(blob);
console.log(blob.size); // 12 (tamaño en bytes)
console.log(blob.type); // text/plain */

//Crear un objeto File manualmente
/* const blob = new Blob(["Hola, mundo"], { type: "text/plain" });
console.log(blob.size); // 12 (tamaño en bytes)
console.log(blob.type); // text/plain
const archivo = new File(["Contenido del archivo"], "archivo.txt", { type: "text/plain" });
console.log(archivo);
console.log(archivo.name); // "archivo.txt"
console.log(archivo.size); // 20 */

// Leer archivo en JS
/* const campoArchivo = document.getElementById("archivo");
campoArchivo.addEventListener("change", (event) => {
    const file = event.target.files[0];
    console.log(file);
    const reader = new FileReader();
    reader.onload = () => console.log(reader.result);
    reader.readAsText(file);
})

const reader = new FileReader();
reader.onload = () => {
    const arrayBuffer = reader.result;
    console.log(new Uint8Array(arrayBuffer)); // Muestra los datos en binario
};
reader.readAsArrayBuffer(file); */

// Vistas sobre ArrayBuffer
/* const buffer = new ArrayBuffer(4); // 4 bytes = 32 bits
const view = new Uint16Array(buffer);
view[0] = 5000;
view[1] = 1000;
console.log(view); // Uint16Array(2) [5000, 1000] */

// DataView
/* const buffer = new ArrayBuffer(4);
const dataView = new DataView(buffer);
console.log(dataView);
dataView.setInt16(0, 32000, true); // posición, valor, littleEndian
console.log(dataView.getInt16(0, true)); // 32000
console.log(dataView.getInt32(0, true)); // 32000 */

// Combinación de Vistas
/* const buffer = new ArrayBuffer(8);
const uint8 = new Uint8Array(buffer);
const float64 = new Float64Array(buffer);
uint8[0] = 64;
console.log(float64[0]); // La representación binaria se interpreta como un número de punto flotante */

// TextEncoder => convertir de texto a binario
/* const encoder = new TextEncoder();
const bytes = encoder.encode("¡Hola, mundo!");
//bytes[2] = 20; // Modificar el contenido binario, modifico el resultado final del texto almacenado
console.log(bytes);

// TextDecoder => convertir de binario a texto
const decoder = new TextDecoder("utf-8");
const texto = decoder.decode(bytes);
console.log(texto); // "¡Hola, mundo!" */

// Ejemplo completo con arrayBuffer
/* const textoOriginal = "Programación 🔧";
const encoder = new TextEncoder();
const buffer = encoder.encode(textoOriginal);
console.log(buffer);
const decoder = new TextDecoder();
const textoFinal = decoder.decode(buffer);
console.log(textoFinal); // "Programación 🔧" */

// File y ReadFile
// File
// Ejemplo para leer un archivo de texto/csv
/* const input = document.querySelector('input[type="file"]');
input.addEventListener('change', () => {
    const file = input.files[0];
    //console.log(file.name, Math.ceil((file.size)/1024) + "kbytes", file.type);

    // ReadFile
    const reader = new FileReader();
    reader.onload = function () {
        console.log("Contenido:", reader.result);
        mostrarContenido(reader);
    };
    reader.onerror = function () {
        console.error("Error de lectura", reader.error);
    };
    reader.readAsText(file); // o readAsDataURL, readAsArrayBuffer
})

function mostrarContenido(reader) {
    const contenido = document.getElementById("contenido");   
    let contenidoHTML = `<table class="table">`

    for (const fila of reader.result.split("\n")) {
        contenidoHTML += `<tr>`;

        for (const columna of fila.split(";")) {
            contenidoHTML += `<td>${columna}</td>`
        }

        contenidoHTML += `</tr>`;
    }

    contenidoHTML += `</table>`;
    contenido.innerHTML = contenidoHTML;
} */

// Ejemplo para abrir una imagen
const input = document.querySelector('input[type="file"]');
input.addEventListener('change', () => {
    const file = input.files[0];
    const imagen = document.getElementById("imagen");
    console.log(file.name, Math.ceil((file.size)/1024) + "kbytes", file.type);

    // Leer el contenido del archivo
    const reader = new FileReader();
    reader.onload = () => {
        imagen.src = reader.result;
    };
    reader.readAsDataURL(file);
})