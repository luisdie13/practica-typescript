"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Ejercicio 1: Suma segura
function sumarSeguro(a, b) {
    if (Number.isFinite(a) && Number.isFinite(b)) {
        return a + b;
    }
    else {
        throw new Error("Entrada invalida");
    }
}
console.log(sumarSeguro(2, 3));
// Ejercicio 2: Logger configurable
function log(msg, prefix = "[INFO]") {
    console.log(`${prefix} ${msg}`);
}
console.log(log("tarea completada"));
console.log(log("Ha ocurrido un fallo", "[Error]"));
// Ejercicio 3: Saludo flexible
function saludar(nombre) {
    const nombreFinal = nombre ?? "visitante";
    return `Hola ${nombreFinal}`;
}
console.log(saludar());
console.log(saludar("Ana"));
// Ejercicio 4: Suma variable 
function sumarLista(...nums) {
    return nums.reduce((acumulador, numeroActual) => acumulador + numeroActual, 0);
}
console.log(sumarLista(1, 2, 3));
console.log(sumarLista());
function aplicarDescuento(p) {
    const descuentoAplicado = p.descuento ? p.descuento : 0;
    return p.precio - descuentoAplicado;
}
console.log(aplicarDescuento({ id: 1, nombre: "TV", precio: 1000 }) === 1000);
console.log(aplicarDescuento({ id: 2, nombre: "Laptop", precio: 2000, descuento: 200 }) === 1800);
function agregarError(dic, codigo, mensaje) {
    dic[codigo] = mensaje;
}
const d = {};
agregarError(d, "404", "No encontrado");
console.log(d["404"] === "No encontrado");
function formatearCliente(c) {
    return `${c.nombre} (${c.direccion.ciudad}): ${c.direccion.calle}`;
}
console.log(formatearCliente({ nombre: "Luis", direccion: { calle: "Av. Central", ciudad: "Guatemala" } }));
// Ejercicio 8: Limpieza de nombres
function limpiarNombres(nombres) {
    return nombres
        .map(nombre => nombre.trim())
        .filter(nombre => nombre !== '');
}
console.log(limpiarNombres(["  Ana", "", " Luis"]));
//Ejercicio 9: Mezcla segura
function soloStrings(valores) {
    return valores
        .filter(valor => typeof valor === 'string')
        .map(valor => valor.toUpperCase());
}
console.log(soloStrings(["a", 1, "b", 2]));
// Ejercicio 10: Tupla resultado de division
function dividirTS(a, b) {
    if (b === 0) {
        return [0, false];
    }
    else {
        return [a / b, true];
    }
}
console.log(dividirTS(10, 2));
console.log(dividirTS(5, 0));
// Ejercicio 11: Cuenta bancaria (encapsulación)
class Cuenta {
    saldo;
    constructor() {
        this.saldo = 0;
    }
    depositar(monto) {
        if (monto > 0) {
            this.saldo += monto;
        }
    }
    retirar(monto) {
        if (monto > 0 && this.saldo >= monto) {
            this.saldo -= monto;
            return true;
        }
        return false;
    }
    getSaldo() {
        return this.saldo;
    }
}
//Ejercicio 12: Usuario con atajos de constructor
class Usuario {
    nombre;
    edad;
    correo;
    constructor(nombre, edad, correo) {
        this.nombre = nombre;
        this.edad = edad;
        this.correo = correo;
    }
    getEdad() { return this.edad; }
}
const usuario1 = new Usuario("Luis", 30, "luis@ejemplo.com");
console.log(usuario1.nombre);
console.log(usuario1.getEdad());
// Esto causará un error de compilación
// console.log(usuario1.correo);
// Ejercicio 13: Herencia de vehículo
class Vehiculo {
    marca;
    modelo;
    constructor(marca, modelo) {
        this.marca = marca;
        this.modelo = modelo;
    }
    encender() {
        return `${this.marca} ${this.modelo} ha sido encendido.`;
    }
}
class Auto extends Vehiculo {
    puertas;
    constructor(marca, modelo, puertas) {
        super(marca, modelo);
        this.puertas = puertas;
    }
    tocarBocina() {
        return "¡Bocina de auto!";
    }
}
class Moto extends Vehiculo {
    constructor(marca, modelo) {
        super(marca, modelo);
    }
    hacerCaballito() {
        return "¡Haciendo un caballito!";
    }
}
console.log(new Auto("Toyota", "Corolla", 4).encender());
console.log(new Moto("Yamaha", "R3").hacerCaballito());
// Ejercicio 14: Clase abstracta Animal (abstracción)
class Animal {
    nombre;
    constructor(nombre) {
        this.nombre = nombre;
    }
    mover() {
        return `${this.nombre} se está moviendo.`;
    }
}
class Perro extends Animal {
    sonido() {
        return "Guau, guau!";
    }
}
class Gato extends Animal {
    sonido() {
        return "Miau, miau!";
    }
}
function presentar(a) {
    return `El animal dice: "${a.sonido()}" y ${a.mover()}`;
}
console.log(presentar(new Perro("Firulais")));
console.log(presentar(new Gato("Michi")));
// Ejercicio 15: Polimorfismo de Figuras
class Figura {
}
class Rectangulo extends Figura {
    ancho;
    alto;
    constructor(ancho, alto) {
        super();
        this.ancho = ancho;
        this.alto = alto;
    }
    area() {
        return this.ancho * this.alto;
    }
}
class Circulo extends Figura {
    radio;
    constructor(radio) {
        super();
        this.radio = radio;
    }
    area() {
        return Math.PI * this.radio ** 2;
    }
}
function imprimirArea(f) {
    return `Área: ${f.area()}`;
}
console.log(imprimirArea(new Rectangulo(5, 3)));
console.log(imprimirArea(new Circulo(4)));
