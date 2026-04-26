
const auto = {
    marca: "Toyota", modelo: "Corolla", año: 2020,

    detalle: function () {
        return console.log(`El auto es un ${this.marca} ${this.modelo} del año ${this.año}.`);
    }
};

auto.detalle(); // "El auto es un Toyota Corolla del año 2020."

// 2
function Persona(nombre, edad) {
    this.nombre = nombre;
    this.edad = edad;
}

const persona1 = new Persona("Juan", 30);
const persona2 = new Persona("María", 25);

Persona.prototype.saludar = function () {
    return console.log(`Hola, mi nombre es ${this.nombre} y tengo ${this.edad} años.`);
}
persona1.saludar(); // "Hola, mi nombre es Juan y tengo 30 años."
persona2.saludar(); // "Hola, mi nombre es María y tengo 25 años."

// 3

class Mamifero {
    constructor(nombre, edad, esDomestico) {
        this.nombre = nombre;
        this.edad = edad;
        this.esDomestico = esDomestico;
    }
    emitirSonido() {
        return console.log(`${this.nombre} emite un sonido.`);
    }
}

class Perro extends Mamifero {
    constructor(nombre, edad, esDomestico, raza) {
        super(nombre, edad, esDomestico);
        this.raza = raza;
    }
    emitirSonido() {
        return console.log(`${this.nombre} ladra.`);
    }
}
class Gato extends Mamifero {
    constructor(nombre, edad, esDomestico, color) {
        super(nombre, edad, esDomestico);
        this.color = color;
    }
    emitirSonido() {
        return console.log(`${this.nombre} maúlla.`);
    }
}

const perro1 = new Perro("Rex", 5, true, "Labrador");
const gato1 = new Gato("Mittens", 3, true, "Gris");

perro1.emitirSonido(); // "Rex ladra."
gato1.emitirSonido(); // "Mittens maúlla."

// 4
const estudiantes = [
  {
    nombre: "Ana",
    edad: 20,
    curso: "Matemáticas"
  },
  {
    nombre: "Luis",
    edad: 22,
    curso: "Historia"
  },
  {
    nombre: "Sofía",
    edad: 19,
    curso: "Biología"
  }
];

for (let i = 0; i < estudiantes.length; i++) {
  console.log(`Nombre: ${estudiantes[i].nombre}, Edad: ${estudiantes[i].edad}, Curso: ${estudiantes[i].curso}`);
}

let contador = 0;
for (const estudiante of estudiantes) {
  if (contador === 1) {
    console.log(estudiante.nombre); 
    
    break; 
  }
  contador++;
}
