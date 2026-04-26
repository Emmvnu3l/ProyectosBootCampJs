var x = 1;
let y = 2;
const z = 3;

function sum(a,b){
    return a + b;
}

const sumarrow = (a, b) => a + b;


function saludo(nombre = "invitado") {
    return console.log(`Hola ${nombre}`);}

    saludo(); 

// 2

var nombre = "emmanuel";
var curso = "bootcamp fullstack js";

console.log(`Hola, mi nombre es ${nombre} y estoy tomando el curso de ${curso}`);


class Persona {
    constructor(nombre, edad, curso) {
        this.nombre = nombre;
        this.edad = edad;
        this.curso = curso;
    }}

let persona1 = new Persona("Emmanuel", 26, "Bootcamp Fullstack JS");

const {nombre, edad, curso} = persona1;

console.log(`Hola, mi nombre es ${nombre} y tengo ${edad} años y estoy tomando el curso de ${curso}`);


const persona2 = {...persona1, nombre: "María", edad: 30};
console.log(`Hola, mi nombre es ${persona2.nombre} y tengo ${persona2.edad} años y estoy tomando el curso de ${persona2.curso}`);

//3

class animal {
    constructor(nombre, especie, sonido) {
        this.nombre = nombre;
        this.especie = especie;
        this.sonido = sonido;
    }
    hacerSonido() {
        console.log(`${this.nombre} hace ${this.sonido}`);
    }
}

class perro extends animal {
    constructor(nombre, edad) {
        super(nombre, "perro", "guau");
        this.edad = edad;
    }
}

const miPerro = new perro("Firulais", 5);
miPerro.hacerSonido();

// 4
