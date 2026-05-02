// Importar el módulo express
const express = require('express');

// Inicializar la aplicación Express
const app = express();

// Definir el puerto en el que correrá el servidor (3000)
const puerto = 3000;

// Definir la ruta '/' para que responda con el mensaje solicitado
app.get('/', (req, res) => {
  res.send('Servidor Express en ejecución');
});

// Iniciar el servidor y escuchar en el puerto definido
app.listen(puerto, () => {
  console.log(`Servidor corriendo en http://localhost:${puerto}`);
});
