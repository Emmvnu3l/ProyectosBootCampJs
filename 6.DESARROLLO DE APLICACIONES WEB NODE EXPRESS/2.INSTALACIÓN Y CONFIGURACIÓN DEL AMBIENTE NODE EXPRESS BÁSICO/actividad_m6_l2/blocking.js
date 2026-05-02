const fs = require('fs');

console.log('Inicio - Lectura SÍNCRONA (bloqueante)');
const contenido = fs.readFileSync('archivo.txt', 'utf8');
console.log('Contenido:', contenido);
console.log('Fin de lectura bloqueante');