-- 1. Creacion de tablas

CREATE TABLE departamento (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE empleado (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    correo VARCHAR(100),
    departamento_id INTEGER,
    FOREIGN KEY (departamento_id) REFERENCES departamento(id)
);


-- 2. Modificar tablas existentes

-- Agregar columna fecha_ingreso a empleados
ALTER TABLE empleado
ADD COLUMN fecha_ingreso DATE;

-- Agregar columna ubicacion a departamentos
ALTER TABLE departamento
ADD COLUMN ubicacion VARCHAR(100);

-- Hacer que correo no permita nulos
ALTER TABLE empleado
ALTER COLUMN correo SET NOT NULL;

-- Intentar modificar clave primaria
ALTER TABLE empleado
ALTER COLUMN id TYPE VARCHAR(20);
-- reusltado: ERROR:  cannot alter type of a primary key column

-- 3. Eliminar y truncar tablas

-- DROP tabla empleados 
DROP TABLE IF EXISTS empleado;

-- CREATE tabla temporal de prueba
CREATE TEMP TABLE prueba_temporal (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50)
);

-- Insertar registros
INSERT INTO prueba_temporal (nombre) VALUES
('Registro 1'),
('Registro 2');

-- Ejecutar TRUNCATE
TRUNCATE TABLE prueba_temporal;
