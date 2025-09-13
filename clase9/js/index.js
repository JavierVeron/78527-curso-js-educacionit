// Programación reactiva y monitoreo de cambios
/* import { Observable } from 'rxjs';

const observable = new Observable(subscriber => {
    subscriber.next('Valor 1');
    subscriber.next('Valor 2');
    setTimeout(() => {
        subscriber.error("Pasó algo..."); // Forzar a que falle nuestra ejecución
    }, 1000);
    setTimeout(() => {
        subscriber.next('Valor 3');
        subscriber.complete(); // Finaliza la emisión
    }, 2000);
});

observable.subscribe({
    next: value => console.log(value),
    complete: () => console.log('Observable finalizado'),
    error: err => console.error('Error:', err),
}); */

// Objeto OF
/* import { of } from 'rxjs';

//const obs = of(10, 20, 30);
const obs = of({id:1, nombre:"Coca Cola"}, {id:2, nombre:"Pepsi"}, {id:3, nombre:"Seven Up"});
obs.subscribe(console.log); */

// Objeto FROM
/* import { from } from 'rxjs';

//const obs = from([1, 2, 3, 4]); // Desde un array
//const obs = from([{id:1, nombre:"Coca Cola"}, {id:2, nombre:"Pepsi"}, {id:3, nombre:"Seven Up"}]);
//obs.subscribe(console.log);

// Fetch tradicional
fetch("https://fakestoreapi.com/products")
.then(response => {
    console.log(response);
    return response.json();
})
.then(data => {
    console.log(data);
})

// Observable de un Fetch de una API
const observable = from(fetch("https://fakestoreapi.com/products"));
observable.subscribe(response => response.json().then(data => console.log(data))); */

// Objeto INTERVAL
/* import { interval } from 'rxjs';

const obs = interval(2000); // Emite cada segundo
obs.subscribe(console.log);  */

// Objeto FROMEVENT
/* import { fromEvent } from 'rxjs';

const clickObservable = fromEvent(document, 'click');
clickObservable.subscribe(() => console.log('Clic detectado!')); */

// Método Map
/* import { of } from 'rxjs';
import { map } from 'rxjs/operators';

of(1, 2, 3).pipe(
    map(num => num * 10)
).subscribe(console.log); */

// Método Filter
/* import { of } from 'rxjs';
import { filter } from 'rxjs/operators';

of(1, 2, 3, 4, 5, 6, 7, 8).pipe(
    filter(num => (num % 2 == 0))
).subscribe(console.log); */

// Método Merge Map
/* import { fromEvent, interval } from 'rxjs';
import { mergeMap } from 'rxjs/operators';

//const documento = document.getElementById("contenido");

fromEvent(document, 'click').pipe(
    mergeMap(() => interval(500))
).subscribe(console.log); */

// Capturando Errores
/* import { throwError, of } from 'rxjs';
import { catchError } from 'rxjs/operators';

const obs = throwError(() => new Error('¡Ocurrió un error!')).pipe(
    catchError(err => {
        console.error(err.message);
        return of('Valor alternativo'); // Retorna un valor seguro
    })
);

obs.subscribe(console.log); */

// Desuscripción de un Observable
/* import { interval } from 'rxjs';

const subscription = interval(1000).subscribe(console.log);
setTimeout(() => {
    subscription.unsubscribe(); // Detiene la suscripción tras 5s
    console.log('Observador cancelado');
}, 5000); */

// Objeto Take
/* import { interval } from 'rxjs';
import { take } from 'rxjs/operators';

interval(1000).pipe(take(3)).subscribe(console.log); */

// Mutation Observer
// Seleccionar el nodo a observar
const targetNode = document.getElementById('observed');
// Crear un nuevo observador
const observer = new MutationObserver(mutations => {
    mutations.forEach(mutation => {
        console.log('Cambio detectado:', mutation);
    });
});
// Configurar opciones de observación
const config = { childList: true, attributes: true, subtree: true };
// Iniciar la observación
observer.observe(targetNode, config);
// Simular cambio en el DOM
setTimeout(() => {
    //targetNode.textContent = 'Nuevo contenido detectado';
}, 2000);

document.getElementById("boton").addEventListener("click", function() {
    //targetNode.className = "bg-secondary"
    //targetNode.innerHTML = "Hola"

    // Crear un nuevo nodo
    const nuevoElemento = document.createElement("p")
    nuevoElemento.innerHTML = "Nuevo Párrafo";
    nuevoElemento.className = "text-white bg-dark p-3";
    targetNode.appendChild(nuevoElemento);
})

// Desconectar el observador
setTimeout(() => {
    observer.disconnect();
    console.log('Observación detenida');
}, 5000);