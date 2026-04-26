const palabraInput = document.querySelector("#palabra");
const vecesInput = document.querySelector("#veces");
const btnRepetir = document.querySelector("#btnRepetir");
const resultadoRepetir = document.querySelector("#resultadoRepetir");

const colorTextoInput = document.querySelector("#colorTexto");
const btnAplicarColor = document.querySelector("#btnAplicarColor");
const parrafoColor = document.querySelector("#parrafoColor");

const numeroInput = document.querySelector("#numero");
const btnGenerar = document.querySelector("#btnGenerar");
const resultadoNumero = document.querySelector("#resultadoNumero");

btnRepetir.addEventListener("click", () => {
  const palabra = palabraInput.value.trim();
  const veces = Number.parseInt(vecesInput.value, 10);

  if (!palabra) {
    resultadoRepetir.textContent = "Escribe una palabra.";
    return;
  }

  if (Number.isNaN(veces) || veces < 1) {
    resultadoRepetir.textContent = "Ingresa una cantidad valida mayor o igual a 1.";
    return;
  }

  resultadoRepetir.textContent = Array(veces).fill(palabra).join(" ");
});

btnAplicarColor.addEventListener("click", () => {
  parrafoColor.style.backgroundColor = colorTextoInput.value;
});

btnGenerar.addEventListener("click", () => {
  const numero = Number.parseInt(numeroInput.value, 10);

  if (Number.isNaN(numero) || numero < 1) {
    resultadoNumero.textContent = "Ingresa un numero valido mayor o igual a 1.";
    return;
  }

  const lista = [];
  for (let i = 1; i <= numero; i += 1) {
    lista.push(i);
  }

  resultadoNumero.textContent = lista.join(" - ");
});
