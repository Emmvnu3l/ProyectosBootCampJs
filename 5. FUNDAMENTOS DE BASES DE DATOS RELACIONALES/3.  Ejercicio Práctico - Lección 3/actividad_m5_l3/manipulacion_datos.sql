-- Crear tablas para la base de datos de clientes y pedidos

DROP TABLE IF EXISTS pedido;
DROP TABLE IF EXISTS cliente;
DROP TABLE IF EXISTS ciudad;

CREATE TABLE ciudad (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50)
);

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


-- ciudades
INSERT INTO ciudad (nombre) VALUES
('Santiago'),
('Valparaiso'),
('Concepcion');

-- 3 clientes
INSERT INTO cliente (nombre, ciudad_id) VALUES
('Ana Torres', 1),
('Bruno Diaz', 2),
('Carla Rojas', 3),
('Diego Perez', 1);

-- 5 pedidos asociados a clientes
INSERT INTO pedido (cliente_id, fecha, total) VALUES
(1, '2026-04-01', 25000),
(1, '2026-04-02', 48000),
(2, '2026-04-03', 15000),
(3, '2026-04-04', 32000),
(4, '2026-04-05', 89000);


-- 2) Actualizacion de datos (UPDATE)

-- UPDATE de la ciudad del cliente con id = 2 a "Viña del Mar"
INSERT INTO ciudad (nombre)
SELECT 'Viña del Mar'
WHERE NOT EXISTS (
    SELECT 1
    FROM ciudad
    WHERE nombre = 'Viña del Mar'
);

UPDATE cliente
SET ciudad_id = (
    SELECT id
    FROM ciudad
    WHERE nombre = 'Viña del Mar'
    LIMIT 1
)
WHERE id = 2;

-- UPDATE el total de un pedido existente
UPDATE pedido
SET total = 55000
WHERE id = 2;

-- DELETE un pedido por su id
DELETE FROM pedido
WHERE id = 3;

-- Intentar eliminar un cliente que tiene pedidos asociados.
DO $$
BEGIN
    BEGIN
        DELETE FROM cliente
        WHERE id = 1;
        RAISE NOTICE 'El cliente se elimino correctamente (no era el resultado esperado).';
    EXCEPTION
        WHEN foreign_key_violation THEN
            RAISE NOTICE 'No se puede eliminar el cliente con id = 1 porque tiene pedidos asociados.';
    END;
END $$;

-- Resultado: falla por restriccion de integridad referencial.