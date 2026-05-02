const fs = require('fs');

console.log('Inicio - Lectura ASÍNCRONA (no bloqueante)');
fs.readFile('archivo.txt', 'utf8', (err, contenido) => {
  if (err) throw err;
  console.log('Contenido:', contenido);
  console.log('Fin de lectura asíncrona');
});
console.log('Esto se imprime antes de terminar la lectura');