const salida = document.getElementById('salida');
const btnValidar = document.getElementById('btnValidar');
const btnSumarImpares = document.getElementById('btnSumarImpares');
const btnSumatorias = document.getElementById('btnSumatorias');

function mostrarMensaje(mensaje) {
  salida.textContent = mensaje;
}

// Convierte un valor ingresado por prompt en número y reporta si es válido.
function validarNumero(callback) {
  const entrada = prompt('Ingresa un número');

  // Si el usuario cancela, también se considera un flujo no válido.
  if (entrada === null) {
    callback(false, null, 'Entrada cancelada por el usuario.');
    return;
  }

  const numero = Number(entrada);
  const esValido = entrada.trim() !== '' && Number.isFinite(numero);

  callback(esValido, esValido ? numero : null, entrada);
}

// Suma todos los números impares entre 1 y el número recibido.
function sumarImpares(numero) {
  let suma = 0;

  for (let i = 1; i <= numero; i += 1) {
    if (i % 2 !== 0) {
      suma += i;
    }
  }

  return suma;
}

// Calcula la suma de impares y llama al callback después de 5 segundos.
function calcular_y_avisar_despues(numero, callback) {
  const resultado = sumarImpares(numero);

  setTimeout(() => {
    callback(resultado);
  }, 5000);

  return resultado;
}

// Calcula la suma de sumatorias sucesivas: 1 + (1 + 2) + ... + (1 + ... + n).
function calcularSumatoriasSucesivas(numero) {
  let total = 0;
  let acumulado = 0;

  for (let i = 1; i <= numero; i += 1) {
    acumulado += i;
    total += acumulado;
  }

  return total;
}

// Ejecuta un callback o un callback de error según el valor calculado.
function calcular_y_avisar_dependiendo(numero, callback, callback_error) {
  const resultado = calcularSumatoriasSucesivas(numero);

  if (resultado < 1000) {
    callback(resultado);
  } else {
    callback_error(resultado);
  }

  return resultado;
}

btnValidar.addEventListener('click', () => {
  validarNumero((esValido, numero, valorOriginal) => {
    if (esValido) {
      mostrarMensaje(`El valor ingresado (${numero}) es un número válido.`);
      return;
    }

    mostrarMensaje(`El valor ingresado (${valorOriginal}) no es un número válido.`);
  });
});

btnSumarImpares.addEventListener('click', () => {
  validarNumero((esValido, numero, valorOriginal) => {
    if (!esValido) {
      mostrarMensaje(`No se puede continuar porque "${valorOriginal}" no es un número válido.`);
      return;
    }

    mostrarMensaje(`Calculando la suma de impares entre 1 y ${numero}... espera 5 segundos.`);

    calcular_y_avisar_despues(numero, (resultado) => {
      mostrarMensaje(`El valor de la sumatoria es ${resultado}. Este resultado se obtuvo hace 5 segundos.`);
    });
  });
});

btnSumatorias.addEventListener('click', () => {
  validarNumero((esValido, numero, valorOriginal) => {
    if (!esValido) {
      mostrarMensaje(`No se puede continuar porque "${valorOriginal}" no es un número válido.`);
      return;
    }

    calcular_y_avisar_dependiendo(
      numero,
      (resultado) => {
        mostrarMensaje(`Las sumatorias sucesivas de números es ${resultado}.`);
      },
      (resultado) => {
        mostrarMensaje(`El resultado fue ${resultado}. El número ingresado sobrepasa el objetivo de la función.`);
      }
    );
  });
});