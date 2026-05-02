const yargs = require('yargs/yargs');
const hideBin = require('yargs/helpers').hideBin;
const moment = require('moment');

// Yargs: recibir parámetro --nombre
const argv = yargs(hideBin(process.argv)).argv;
const nombre = argv.nombre || 'Usuario';

// Ejecutar con: node paquetes.js --nombre=Daniel
console.log(`¡Hola ${nombre}! estas en probando la instalación de paquetes en Node.js`);

// Moment: fecha formateada
const fechaFormato = moment().format('YYYY-MM-DD HH:mm');
console.log(`Fecha actual: ${fechaFormato}`);

//salida: ¡Hola Daniel!
//Fecha actual: 2026-05-02 10:35