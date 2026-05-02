var http = require('http');

var server = http.createServer();

function handleRequest(petic, resp) {
    resp.writeHead(200, {'Content-Type': 'text/plain'});
    resp.write('Hola desde Node.js!');
    resp.end();
}
server.on('request', handleRequest);

server.listen(3000, function() {
    console.log('Servidor corriendo en http://localhost:3000/');
});

