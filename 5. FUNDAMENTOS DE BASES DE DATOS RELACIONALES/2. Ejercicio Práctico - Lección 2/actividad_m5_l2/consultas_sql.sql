
CREATE TABLE cliente (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100),
    ciudad_id INTEGER,
    FOREIGN KEY (ciudad_id) REFERENCES ciudad(id)
);


CREATE TABLE pedido (
    id SERIAL PRIMARY KEY,
    cliente_id INTEGER,
    fecha DATE,
    total NUMERIC,
    FOREIGN KEY (cliente_id) REFERENCES cliente(id)
);

CREATE TABLE ciudad (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50)
);

-- Obtener todos los registros de la tabla clientes
SELECT *
FROM cliente;

-- Obtener nombre y ciudad de clientes que vivan en Valparaiso
SELECT c.nombre, ci.nombre AS ciudad
FROM cliente c
JOIN ciudad ci ON c.ciudad_id = ci.id
WHERE ci.nombre = 'Valparaiso';

-- Obtener el cliente con id = 3
SELECT *
FROM cliente
WHERE id = 3;

-- Contar cuantos clientes hay en total
SELECT COUNT(*) AS total_clientes
FROM cliente;

-- Obtener ciudades distintas donde hay clientes
SELECT DISTINCT ci.nombre AS ciudad
FROM cliente c
JOIN ciudad ci ON c.ciudad_id = ci.id;

-- Agrupar clientes por ciudad y contar cuantos hay en cada una
SELECT ci.nombre AS ciudad, COUNT(*) AS cantidad_clientes
FROM cliente c
JOIN ciudad ci ON c.ciudad_id = ci.id
GROUP BY ci.nombre
ORDER BY cantidad_clientes DESC, ci.nombre ASC;


-- listar todos los pedidos, incluyendo el nombre del cliente
SELECT p.*, c.nombre AS nombre_cliente
FROM pedido p
INNER JOIN cliente c ON c.id = p.cliente_id;

-- Listar todos los pedidos hechos por clientes de Santiago
SELECT p.*, c.nombre AS nombre_cliente, c.ciudad
FROM pedido p
INNER JOIN cliente c ON c.id = p.cliente_id
WHERE c.ciudad = 'Santiago';

-- Obtener total de pedidos por cliente
SELECT c.id, c.nombre, COUNT(p.id) AS total_pedidos
FROM cliente c
LEFT JOIN pedido p ON p.cliente_id = c.id
GROUP BY c.id, c.nombre
ORDER BY total_pedidos DESC, c.nombre ASC;

-- LEFT JOIN para listar todos los clientes y sus pedidos (incluyendo clientes sin pedidos)
SELECT c.id AS cliente_id, c.nombre AS nombre_cliente, p.id AS pedido_id, p.total
FROM cliente c
LEFT JOIN pedido p ON p.cliente_id = c.id
ORDER BY c.id, p.id;

-- Consulta anidada: clientes cuyo total de pedidos supera $100.000
SELECT c.id, c.nombre
FROM cliente c
WHERE c.id IN (
	SELECT p.cliente_id
	FROM pedido p
	GROUP BY p.cliente_id
	HAVING SUM(p.total) > 100000
)
ORDER BY c.id;
