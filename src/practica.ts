// Ejercicio 1: Suma segura
function sumarSeguro(a: number, b: number): number {
    if (Number.isFinite(a) && Number.isFinite(b)) {
        return a + b;
    } else {
        throw new Error ("Entrada invalida");
    }
}

console.log(sumarSeguro (2, 3));

// Ejercicio 2: Logger configurable
function log(msg:string, prefix:string = "[INFO]"):void {
    console.log(`${prefix} ${msg}`);
}

console.log(log("tarea completada"));
console.log(log("Ha ocurrido un fallo", "[Error]"));

// Ejercicio 3: Saludo flexible
function saludar(nombre?:string) : string {
    const nombreFinal = nombre?? "visitante";
    return `Hola ${nombreFinal}`;
}

console.log(saludar());
console.log(saludar("Ana"));

// Ejercicio 4: Suma variable 

function sumarLista(...nums:number[]): number {
    return nums.reduce((acumulador, numeroActual) => acumulador + numeroActual, 0);
}

console.log(sumarLista(1,2,3));
console.log(sumarLista());

//Ejercicio 5: Modelo de producto
interface Producto { 
    readonly id: number; 
    nombre: string; 
    precio: number; 
    descuento?: number 
}

function aplicarDescuento(p: Producto): number {
    const descuentoAplicado = p.descuento ? p.descuento : 0;
    return p.precio - descuentoAplicado;
}

console.log(aplicarDescuento({id: 1, nombre: "TV", precio: 1000}) === 1000);
console.log(aplicarDescuento({id: 2, nombre: "Laptop", precio: 2000, descuento: 200}) === 1800);

// Ejercicio 6: Diccionario de errores
interface DiccionarioErrores {
    [codigo: string]: string;
}

function agregarError(dic: DiccionarioErrores, codigo: string, mensaje: string): void {
    dic[codigo] = mensaje;
}

const d: DiccionarioErrores = {};
agregarError(d, "404", "No encontrado");
console.log(d ["404"] === "No encontrado");

// Ejercicio 7: Cliente con dirección
interface Direccion { 
    calle: string; 
    ciudad: string 
}

interface Cliente { 
    nombre: string; 
    direccion: Direccion; 
    edad?: number 
}

function formatearCliente(c: Cliente): string {
    return `${c.nombre} (${c.direccion.ciudad}): ${c.direccion.calle}`;
}

console.log(formatearCliente({nombre:"Luis", direccion: {calle:"Av. Central", ciudad:"Guatemala"}}));

// Ejercicio 8: Limpieza de nombres
function limpiarNombres(nombres: string[]): string[] {
    return nombres
    .map(nombre => nombre.trim())
    .filter(nombre => nombre !== '');
}

console.log(limpiarNombres(["  Ana", "", " Luis"]));

//Ejercicio 9: Mezcla segura
function soloStrings(valores: (string|number)[]): string[] {
    return valores
    .filter(valor => typeof valor === 'string')
    .map(valor => valor.toUpperCase());
}

console.log(soloStrings(["a", 1, "b", 2]));

// Ejercicio 10: Tupla resultado de division
function dividirTS(a: number, b: number): [number, boolean] {
    if (b === 0) {
        return [0, false];
    } else {
        return [a / b, true];
    }
}

console.log(dividirTS(10,2));
console.log(dividirTS(5,0));

// Ejercicio 11: Cuenta bancaria (encapsulación)
class Cuenta {
    private saldo: number;
    
    constructor() {
        this.saldo = 0;
    }
    
    depositar(monto: number): void {
        if (monto > 0) {
            this.saldo += monto;
        }
    }
    
    retirar(monto: number): boolean {
        if (monto > 0 && this.saldo >= monto) {
            this.saldo -= monto;
            return true;
        }
        return false;
    }
    
    getSaldo(): number {
        return this.saldo;
    }
}

//Ejercicio 12: Usuario con atajos de constructor
class Usuario {
    constructor (
        public nombre: string, 
        private edad: number, 
        protected correo: string
    ) {

    }
    getEdad(): number { return this. edad }
}

const usuario1 = new Usuario("Luis", 30, "luis@ejemplo.com");
console.log(usuario1.nombre);
console.log(usuario1.getEdad());
// Esto causará un error de compilación
// console.log(usuario1.correo);

// Ejercicio 13: Herencia de vehículo
class Vehiculo {
    constructor(public marca: string, public modelo: string) {

        }
        encender(): string {
            return `${this.marca} ${this.modelo} ha sido encendido.`;
        }
    }

class Auto extends Vehiculo {
    constructor(marca: string, modelo: string, public puertas: number) {
        super(marca, modelo);
    }
    tocarBocina(): string {
        return "¡Bocina de auto!";
    }
}

class Moto extends Vehiculo {
    constructor(marca: string, modelo: string) {
        super(marca, modelo);
    }
    
    hacerCaballito(): string {
        return "¡Haciendo un caballito!";
    }
}

console.log(new Auto("Toyota", "Corolla", 4).encender());
console.log(new Moto("Yamaha", "R3").hacerCaballito());

// Ejercicio 14: Clase abstracta Animal (abstracción)
abstract class Animal {
    constructor(protected nombre: string) {}
    abstract sonido(): string;
    mover(): string {
        return `${this.nombre} se está moviendo.`;
    }
}

class Perro extends Animal {
    sonido(): string {
        return "Guau, guau!";
    }
}

class Gato extends Animal {
    sonido(): string {
        return "Miau, miau!";
    }
}

function presentar(a: Animal): string {
    return `El animal dice: "${a.sonido()}" y ${a.mover()}`;
}

console.log(presentar(new Perro("Firulais")));
console.log(presentar(new Gato("Michi")));

// Ejercicio 15: Polimorfismo de Figuras
abstract class Figura {
    abstract area(): number;
}

class Rectangulo extends Figura {
    constructor(private ancho: number, private alto: number) {
        super();
    }
    
    area(): number {
        return this.ancho * this.alto;
    }
}

class Circulo extends Figura {
    constructor(private radio: number) {
        super();
    }

    area(): number {
        return Math.PI * this.radio ** 2;
    }
}

function imprimirArea(f: Figura): string {
    return `Área: ${f.area()}`;
}

console.log(imprimirArea(new Rectangulo(5,3)));
console.log(imprimirArea(new Circulo(4)));