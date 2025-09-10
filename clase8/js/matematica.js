// Exportando funciones individualmente
export function sumar(a, b) {
    return a + b;
}

export function restar(a, b) {
    return a - b;
}

// Exportando una constante
export const PI = 3.1416;
// Exportando una clase

export class Calculadora {
    static multiplicar(a, b) {
        return a * b;
    }   
}

function sumar2(a, b) {
    return a + b;
}

// Exportación por defecto
export default sumar2