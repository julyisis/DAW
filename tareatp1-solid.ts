// PRIMER TRABAJO PRACTICO DESARROLLO DE APLICACIONES WEB - UNER 2026
// ==================== PARTE 1: INTERFAZ Y MODELOS ====================



interface AnimalNombre {
    readonly nombre: string;
}

interface AnimalGrito {
    gritar(): string;
}

interface AnimalDescripcion {
    obtenerDescripcion(): string;
}


interface Animal extends AnimalNombre, AnimalGrito, AnimalDescripcion {}

// ==================== PARTE 2: IMPLEMENTACIONES CONCRETAS ====================




// Clase base abstracta para no repetir lógica de descripción
abstract class AnimalBase implements Animal {
    constructor(public readonly nombre: string) {}
    
    abstract gritar(): string;
    
    
    obtenerDescripcion(): string {
        return `El animal ${this.nombre} hace ${this.gritar()}`;
    }
}

class Perro extends AnimalBase {
    private static readonly SONIDO = "¡Guau guau!";
    
    gritar(): string {
        return Perro.SONIDO;
    }
}

class Gato extends AnimalBase {
    private static readonly SONIDO = "¡Miauuuu!";
    
    gritar(): string {
        return Gato.SONIDO;
    }
}

class Vaca extends AnimalBase {
    private static readonly SONIDO = "¡Muuuuu!";
    
    gritar(): string {
        return Vaca.SONIDO;
    }
}

// ==================== PARTE 3: SERVICIOS Y LÓGICA DE NEGOCIO ====================





class AnimalDescriber {
    describir(animal: Animal): void {
        console.log(animal.obtenerDescripcion());
    }
    

    describirTodos(animales: Animal[]): void {
        animales.forEach(animal => this.describir(animal));
    }
}

// ==================== PARTE 4: CREACIÓN DE INSTANCIAS ====================


class AnimalFactory {
    static crearPerro(nombre: string): Animal {
        return new Perro(nombre);
    }
    
    static crearGato(nombre: string): Animal {
        return new Gato(nombre);
    }
    
    static crearVaca(nombre: string): Animal {
        return new Vaca(nombre);
    }
}


const perro: Animal = AnimalFactory.crearPerro("Dani");
const gato: Animal = AnimalFactory.crearGato("Juli");
const vaca: Animal = AnimalFactory.crearVaca("May");

// ==================== PARTE 5: EJECUCIÓN ====================

const describer = new AnimalDescriber();

console.log("=== DESCRIPCIÓN DE ANIMALES ===");
describer.describirTodos([perro, gato, vaca]);
console.log("");

// ==================== PARTE 6: ENUM CON VALORES SEMÁNTICOS ====================


const enum DiasSemana {
    LUNES,      // 0
    MARTES,     // 1
    MIERCOLES,  // 2
    JUEVES,     // 3
    VIERNES,    // 4
    SABADO,     // 5
    DOMINGO     // 6
}


function obtenerNombreDia(dia: DiasSemana): string {
    const nombres = {
        [DiasSemana.LUNES]: "Lunes",
        [DiasSemana.MARTES]: "Martes",
        [DiasSemana.MIERCOLES]: "Miércoles",
        [DiasSemana.JUEVES]: "Jueves",
        [DiasSemana.VIERNES]: "Viernes",
        [DiasSemana.SABADO]: "Sábado",
        [DiasSemana.DOMINGO]: "Domingo"
    };
    return nombres[dia];
}

// ==================== PARTE 7: UNION TYPES CON TYPE GUARD ====================


type NumeroOString = number | string;


class VariableUnionManager {
    private valor: NumeroOString;
    
    constructor(valorInicial: NumeroOString) {
        this.valor = valorInicial;
    }
    
    establecerValor(nuevoValor: NumeroOString): void {
        this.valor = nuevoValor;
    }
    
    obtenerValor(): NumeroOString {
        return this.valor;
    }
    
    
    esString(): this is { valor: string } {
        return typeof this.valor === "string";
    }
    
    esNumero(): this is { valor: number } {
        return typeof this.valor === "number";
    }
    
    mostrar(): void {
        console.log(`Valor actual: ${this.valor} (tipo: ${typeof this.valor})`);
    }
}


const variableManager = new VariableUnionManager("Gallardo");
console.log("=== VARIABLE UNION TYPE ===");
variableManager.mostrar();
variableManager.establecerValor(10);
variableManager.mostrar();
console.log("");

// ==================== PARTE 8: CLASE GENÉRICA MEJORADA ====================



interface Fila<T> {
    agregar(elemento: T): void;
    remover(): T | undefined;
    readonly tamaño: number;        // Propiedad de solo lectura (encapsulamiento)
    estaVacia: boolean;             // Propiedad computada
}


class FilaGenerica<T> implements Fila<T> {
    private elementos: T[] = [];
    
    // Propiedad computada (getter)
    get tamaño(): number {
        return this.elementos.length;
    }
    
    get estaVacia(): boolean {
        return this.tamaño === 0;
    }
    
    agregar(elemento: T): void {
        this.elementos.push(elemento);
        this.notificarAgregado(elemento);
    }
    
    remover(): T | undefined {
        if (this.estaVacia) {
            this.notificarError("No se puede remover de una fila vacía");
            return undefined;
        }
        
        const removido = this.elementos.shift();
        this.notificarRemovido(removido!);
        return removido;
    }
    
    // Métodos privados para encapsular lógica auxiliar
    private notificarAgregado(elemento: T): void {
        console.log(`[Fila] + Agregado: ${this.formatearElemento(elemento)}`);
    }
    
    private notificarRemovido(elemento: T): void {
        console.log(`[Fila] - Removido: ${this.formatearElemento(elemento)}`);
    }
    
    private notificarError(mensaje: string): void {
        console.error(`[Fila] Error: ${mensaje}`);
    }
    
    private formatearElemento(elemento: T): string {
        // Inteligencia para mostrar animales por su nombre
        if (this.esAnimal(elemento)) {
            return (elemento as any).nombre;
        }
        return String(elemento);
    }
    
    private esAnimal(elemento: T): boolean {
        return elemento !== null && 
               typeof elemento === 'object' && 
               'nombre' in elemento &&
               'gritar' in elemento;
    }
    
    // Método utilitario para mostrar el estado (un extra util que podemos sacar)
    mostrarEstado(): void {
        const elementosStr = this.elementos.map(e => this.formatearElemento(e)).join(", ");
        console.log(`[Fila] Estado: [${elementosStr}] (tamaño: ${this.tamaño})`);
    }
}

// ==================== PARTE 9 Y 10: USO DE LAS FILAS ====================


class FilaFactory {
    static crearFilaNumerica(): FilaGenerica<number> {
        return new FilaGenerica<number>();
    }
    
    static crearFilaStrings(): FilaGenerica<string> {
        return new FilaGenerica<string>();
    }
    
    static crearFilaAnimales(): FilaGenerica<Animal> {
        return new FilaGenerica<Animal>();
    }
}


const filaNumeros = FilaFactory.crearFilaNumerica();
const filaStrings = FilaFactory.crearFilaStrings();
const filaAnimales = FilaFactory.crearFilaAnimales();

console.log("=== MANIPULACIÓN DE FILAS ===");


console.log("\n--- Fila de números ---");
[100, 200, 300].forEach(num => filaNumeros.agregar(num));
filaNumeros.mostrarEstado();


console.log("\n--- Fila de strings ---");
["TypeScript", "Javascript", "Python"].forEach(str => filaStrings.agregar(str));
filaStrings.mostrarEstado();


console.log("\n--- Fila de animales ---");
[perro, gato, vaca].forEach(animal => filaAnimales.agregar(animal));
filaAnimales.mostrarEstado();


console.log("\n=== REMOVIENDO ELEMENTOS ===");
console.log("\n--- Removiendo de fila de números ---");
filaNumeros.remover();
filaNumeros.mostrarEstado();

console.log("\n--- Removiendo de fila de strings ---");
filaStrings.remover();
filaStrings.mostrarEstado();

console.log("\n--- Removiendo de fila de animales ---");
filaAnimales.remover();
filaAnimales.mostrarEstado();

// adicional de manejo de errores ( para practicar)
console.log("\n=== DEMOSTRACIÓN DE MANEJO DE ERRORES ===");
const filaVacia = new FilaGenerica<number>();
filaVacia.remover(); 

