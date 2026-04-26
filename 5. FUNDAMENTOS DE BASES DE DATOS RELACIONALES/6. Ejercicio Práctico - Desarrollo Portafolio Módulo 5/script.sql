-- Eliminar tablas si existen para evitar conflictos al ejecutar el script varias veces
DROP TABLE IF EXISTS detalle_compras CASCADE;
DROP TABLE IF EXISTS compras CASCADE;
DROP TABLE IF EXISTS productos CASCADE;
DROP TABLE IF EXISTS usuarios CASCADE;

-- PUNTO 1: Crear las tablas necesarias para el sistema de compras

-- Tabla de Usuarios
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Productos
CREATE TABLE productos (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    precio NUMERIC(10, 2) NOT NULL,
    stock INT NOT NULL
);

-- Tabla de Compras
CREATE TABLE compras (
    id SERIAL PRIMARY KEY,
    usuario_id INT NOT NULL,
    fecha_compra TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    subtotal NUMERIC(10, 2) NOT NULL,
    iva NUMERIC(10, 2) NOT NULL,
    total NUMERIC(10, 2) NOT NULL,
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES usuarios(id)
);

-- Tabla de Detalle de Compras
CREATE TABLE detalle_compras (
    id SERIAL PRIMARY KEY,
    compra_id INT NOT NULL,
    producto_id INT NOT NULL,
    cantidad INT NOT NULL,
    precio_unitario NUMERIC(10, 2) NOT NULL,
    subtotal NUMERIC(10, 2) NOT NULL,
    CONSTRAINT fk_compra FOREIGN KEY (compra_id) REFERENCES compras(id),
    CONSTRAINT fk_producto FOREIGN KEY (producto_id) REFERENCES productos(id)
);

-- PUNTO 2: Insertar datos de prueba

-- Insertar 5 usuarios
INSERT INTO usuarios (nombre, email, fecha_registro) VALUES
('Juan Perez', 'juan.perez@email.com', '2025-01-10 10:00:00'),
('Maria Lopez', 'maria.lopez@email.com', '2025-02-15 14:30:00'),
('Carlos Diaz', 'carlos.diaz@email.com', '2025-03-20 09:15:00'),
('Ana Gomez', 'ana.gomez@email.com', '2025-04-05 16:45:00'),
('Luis Silva', 'luis.silva@email.com', '2025-05-12 11:20:00');

-- Insertar 5 productos 
INSERT INTO productos (nombre, precio, stock) VALUES
('Laptop Pro', 1000.00, 10),
('Mouse Inalámbrico', 25.00, 3),   -- Stock crítico
('Teclado Mecánico', 80.00, 20),
('Monitor 24"', 150.00, 5),      -- Stock crítico
('Auriculares Bluetooth', 60.00, 2); -- Stock crítico

-- Insertar 5 compras (Enfocadas en el año 2025, algunas en noviembre)
INSERT INTO compras (usuario_id, fecha_compra, subtotal, iva, total) VALUES
(1, '2025-11-10 10:30:00', 1025.00, 194.75, 1219.75), -- Compra de Juan (Noviembre)
(1, '2025-11-20 15:00:00', 60.00, 11.40, 71.40),      -- 2da Compra de Juan (Noviembre) - Lo hace el usuario con más compras
(2, '2025-11-05 12:00:00', 150.00, 28.50, 178.50),    -- Compra de Maria (Noviembre)
(3, '2025-10-15 09:00:00', 80.00, 15.20, 95.20),      -- Compra de Carlos (Octubre)
(4, '2025-12-01 18:00:00', 25.00, 4.75, 29.75);       -- Compra de Ana (Diciembre)

-- Insertar 5 detalles de compras correspondientes
INSERT INTO detalle_compras (compra_id, producto_id, cantidad, precio_unitario, subtotal) VALUES
(1, 1, 1, 1000.00, 1000.00), -- Compra 1: 1 Laptop
(1, 2, 1, 25.00, 25.00),     -- Compra 1: 1 Mouse
(2, 5, 1, 60.00, 60.00),     -- Compra 2: 1 Auricular
(3, 4, 1, 150.00, 150.00),   -- Compra 3: 1 Monitor
(4, 3, 1, 80.00, 80.00),     -- Compra 4: 1 Teclado
(5, 2, 1, 25.00, 25.00);     -- Compra 5: 1 Mouse

-- PUNTO 3: Consultas SQL

-- A) Actualizar el precio de todos los productos, - 20% por concepto de oferta de verano.
UPDATE productos 
SET precio = precio * 0.80;

-- B) Listar todos los productos con stock critico (Menor o igual a 5 unidades)
SELECT id, nombre, stock 
FROM productos 
WHERE stock <= 5;

-- C) Simular la compra de al menos 3 productos, calcular el subtotal, agregar el IVA (19%) y mostrar el total.
WITH carrito_simulado AS (
    SELECT 
        id, 
        nombre, 
        precio AS precio_oferta, 
        1 AS cantidad_a_comprar, 
        (precio * 1) AS subtotal_item
    FROM productos
    WHERE id IN (1, 2, 3) -- Simulamos llevar 1 Laptop, 1 Mouse y 1 Teclado
),
calculo_final AS (
    SELECT 
        SUM(subtotal_item) AS subtotal,
        SUM(subtotal_item) * 0.19 AS iva,
        SUM(subtotal_item) * 1.19 AS total_compra
    FROM carrito_simulado
)
SELECT subtotal, iva, total_compra FROM calculo_final;

-- D) Mostrar el total de ventas de mes de noviembre del 2025.
SELECT 
    SUM(total) AS total_ventas_noviembre_2025
FROM compras
WHERE EXTRACT(MONTH FROM fecha_compra) = 11 
  AND EXTRACT(YEAR FROM fecha_compra) = 2025;

-- E) Listar el comportamiento de compra del usuario que más compras realizó durante el 2025.
WITH usuario_top AS (
    -- Obtenemos el ID del usuario con más tickets de compra en 2025
    SELECT usuario_id, COUNT(id) AS cantidad_compras
    FROM compras
    WHERE EXTRACT(YEAR FROM fecha_compra) = 2025
    GROUP BY usuario_id
    ORDER BY cantidad_compras DESC
    LIMIT 1
)
-- Mostramos todo su detalle de comportamiento cruzando las tablas
SELECT 
    u.nombre AS nombre_usuario,
    c.fecha_compra,
    p.nombre AS producto_comprado,
    dc.cantidad,
    dc.precio_unitario,
    dc.subtotal,
    c.total AS total_orden
FROM compras c
JOIN usuario_top ut ON c.usuario_id = ut.usuario_id
JOIN usuarios u ON c.usuario_id = u.id
JOIN detalle_compras dc ON c.id = dc.compra_id
JOIN productos p ON dc.producto_id = p.id
ORDER BY c.fecha_compra ASC;