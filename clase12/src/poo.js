// POO de Clases
// Herencia 
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    hablar() {
        console.log(`${this.nombre} hace un sonido`);
    }
}
const perro = new Animal("Firulais");
//perro.hablar(); // Firulais hace un sonido

// Herencia
/* class Gato extends Animal {
    maullar() {
        console.log("El gato maulla");
    }
    hablar() {
        console.log(`${this.nombre} dice miau`);
    }
}

const gato1 = new Gato("Benita");
console.log(gato1.nombre) */

// Encapsulamiento
/* class Cuenta {
    #saldo = 0;
    depositar(monto) {
        if (monto > 0) this.#saldo += monto;
    }
    consultarSaldo() {
        return this.#saldo;
    }
}

const cuentaCorriente = new Cuenta();
cuentaCorriente.depositar(1000);
cuentaCorriente.depositar(2000);
console.log(cuentaCorriente.consultarSaldo()); */

// Polimorfismo
/* class Gato extends Animal {
    hablar() { // redefinir el método que heredo de mi clase padre
        console.log(`${this.nombre} dice miau`);
    }
}

class Perro extends Animal {}

const animales = [new Gato("Luna"), new
Perro("Max")];
console.log(animales);

animales.forEach(a => a.hablar());
// Luna dice miau
// Max dice guau */
