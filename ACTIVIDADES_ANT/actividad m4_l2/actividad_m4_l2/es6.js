// var tiene alcance de funcion; let y const tienen alcance de bloque. const no se reasigna.
var variableVar = "Valor con var";
let variableLet = "Valor con let";
const variableConst = "Valor con const";

function sumar(a, b) {
  return a + b;
}

const sumarFlecha = (a, b) => a + b;

function saludo(nombre = "Invitado") {
  console.log(`Hola, ${nombre}`);
}

const nombre = "Ana";
const curso = "bootcamp JavaScript";

console.log(`Hola ${nombre}, bienvenido al curso de ${curso}.`);

const persona = {
  nombre: "Luis",
  edad: 28,
  curso: "Frontend",
};

const { nombre: nombrePersona, edad, curso: cursoPersona } = persona;
console.log(nombrePersona, edad, cursoPersona);

const personaClonada = { ...persona, curso: "JavaScript Avanzado" };
console.log(personaClonada);

class Animal {
  hacerSonido() {
    console.log("Sonido genérico");
  }
}

class Perro extends Animal {
  hacerSonido() {
    console.log("Guau!");
  }
}

const miPerro = new Perro();
miPerro.hacerSonido();

function promesaDemorada() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Promesa resuelta");
    }, 2000);
  });
}

promesaDemorada().then((mensaje) => {
  console.log("Con .then():", mensaje);
});

async function mostrarPromesaConAsync() {
  const resultado = await promesaDemorada();
  console.log("Con async/await:", resultado);
}

saludo();
console.log(variableVar, variableLet, variableConst);
console.log("Suma tradicional:", sumar(2, 3));
console.log("Suma arrow:", sumarArrow(4, 5));

mostrarPromesaConAsync();