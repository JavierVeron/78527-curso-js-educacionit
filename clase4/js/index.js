/* fetch('https://fakestoreapi.com/products22')
.then(response => response.json()) // Convierte la respuesta en JSON
.then(data => console.log(data)) // Muestra los datos en consola
.catch(error => console.error('Error al obtener los datos:', error))
.finally(() => {
    console.log("Fin del proceso");
}) */


// Try.. Catch
/* async function obtenerDatos() {
    try {
        let response = await fetch('https://fakestoreapi.com/products'); // Llamada a la API
        //if (!response.ok) throw new Error('Error en la respuesta del servidor'); // Verifica si hubo error en la respuesta
        let data = await response.json(); // Convierte la respuesta en JSON
        console.log(data); // Muestra los datos
    } catch (error) {
        console.error('Error al obtener los datos:', error.message); // Captura cualquier error
    }
}

obtenerDatos(); */

// Función asíncrona con try..catch..finally
/* async function obtenerDatos() {
    try {
        let response = await fetch('https://fakestoreapi.com/products'); // Llamada a la API
        //if (!response.ok) throw new Error('Error en la respuesta del servidor'); // Verifica si hubo error en la respuesta
        let data = await response.json(); // Convierte la respuesta en JSON
        console.log(data); // Muestra los datos

        // En caso de quiera generar un error desde JavaScript
        //if (data.length < 50) {
            //throw new Error("Error son muy pocos resultados!");
        //}
    } catch (error) {
        console.error('Error al obtener los datos:', error.message); // Captura cualquier error
    } finally {
        console.log("Fin del proceso");
    }
}

obtenerDatos(); */

// Objeto xmlHTTPRequest()
/* const xhr = new XMLHttpRequest();
xhr.open("GET", "https://fakestoreapi.com/products", true);
xhr.onreadystatechange = function () {    
    if (xhr.readyState === 4 && xhr.status === 200) {
        console.log(JSON.parse(xhr.responseText));
    }
};
xhr.send(); */


// Post con Fetch
/* const product = {nombre:'Remera Blanca', precio:16000, categoria:'remeras'};
fetch('https://fakestoreapi.com/products', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(product)
})
.then(response => response.json())
.then(data => console.log(data)); */

const enviarFormulario = (event) => {
    event.preventDefault();
    const email = document.getElementById("email");
    const contrasena = document.getElementById("contrasena");
    const archivo = document.getElementById("archivo");
    
    const formData = new FormData();
    formData.append("email", email.value);
    formData.append("contrasena", contrasena.value);
    formData.append("archivo", archivo.value);
    console.log(formData);

    /* fetch("https://fakestoreapi.com/products", {
        method: "POST",
        body: formData, // No es necesario establecer Content-Type
    })
    .then(response => response.json())
    .then(data => console.log("Respuesta del servidor:", data))
    .catch(error => console.error("Error en la solicitud:", error)); */

    // Recorriendo todas las claves y valores del objeto formData
    for (let [clave, valor] of formData.entries()) {
        console.log(`${clave}: ${valor}`);
    }

    // Recorriendo las claves
    for (let clave of formData.keys()) {
        console.log("Campo:", clave);
    }

    // Recorriendo los valores
    for (let valor of formData.values()) {
        console.log("Valor:", valor);
    }
}

// Fetch avanzado
fetch('http://127.0.0.1:5500/clase4/images/hamburguesa.webp')
/* .then(response => {
    const contentLength = response.headers.get('Content-Length');
    console.log(`Tamaño total: ${contentLength} bytes / ${Math.round(contentLength/1024)} kbytes`);
}); */
/* .then(response => {
    const reader = response.body.getReader();
    console.log(reader);
    
}); */
/* .then(response => {
    const contentLength = response.headers.get('Content-Length');
    let receivedLength = 0;
    const reader = response.body.getReader();
    return reader.read().then(function processChunk({ done, value }) {
        if (done) {
            console.log('Descarga completada');
            return;
        }
        receivedLength += value.length;
        console.log(`Progreso: ${((receivedLength / contentLength) * 100).toFixed(2)}%`);
        return reader.read().then(processChunk);
    });
}); */

// Cancelar solicitudes
/* const controller = new AbortController();
const signal = controller.signal;
setTimeout(() => controller.abort(), 50);
console.log(signal);

fetch('https://fakestoreapi.com/products', { signal })
.then(response => response.json())
.then(data => console.log(data))
.catch(err => console.error('Error:', err)); */


// Objeto URL
const url = new URL("https://www.google.com/search?q=curso+de+react&client=firefox-b-d&sca_esv=2fdb4996cfdf24b0&sxsrf=AE3TifOtjJnU0L21flPtmF3LHb-1CtGHYQ%3A1756251466497&ei=SkWuaMaVHomB5OUP5bWx2Q0&ved=0ahUKEwjG4q_G0qmPAxWJALkGHeVaLNsQ4dUDCBA&uact=5&oq=curso+de+javascript&gs_lp=Egxnd3Mtd2l6LXNlcnAiE2N1cnNvIGRlIGphdmFzY3JpcHQyBBAAGEcyBBAAGEcyBBAAGEcyBBAAGEcyBBAAGEcyBBAAGEcyBBAAGEcyBBAAGEdIogNQAFgAcAB4ApABAJgBAKABAKoBALgBA8gBAJgCAaACBpgDAIgGAZAGCJIHATGgBwCyBwC4BwDCBwMyLTHIBwQ&sclient=gws-wiz-serp");
/* console.log(url.href);
//console.log(url.search.split("&"));
console.log(url.searchParams);
console.log(url.searchParams.get("q"));
console.log(url.searchParams.get("client"));
url.searchParams.set("q", "curso de next");
url.searchParams.delete("sca_esv");
url.searchParams.delete("sclient");
url.searchParams.delete("oq");
url.searchParams.delete("uact");
url.searchParams.delete("ei");
url.searchParams.delete("gs_lp");
url.searchParams.delete("ved");
console.log(url.searchParams); */

//location.href = url.href; // Redireccionamiento

// Recorrer el objeto url
for (let [clave, valor] of url.searchParams) {
    console.log(`${clave}: ${valor}`);
}

// Construir dinámicamente una url
const nuevaURL = new URL("https://www.vans.com.ar/")
nuevaURL.pathname = "classics";
nuevaURL.searchParams.set("size", "40p01nt0")
nuevaURL.searchParams.set("sizeFamily", "12")
nuevaURL.searchParams.set("skip", "1")
console.log(nuevaURL);
