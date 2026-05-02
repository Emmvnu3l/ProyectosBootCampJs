var http = require('http');

var server = http.createServer();

server.listen(3000, function() {
    console.log('Servidor corriendo en http://localhost:3000/');
});

