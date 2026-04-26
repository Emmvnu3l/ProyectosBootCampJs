# Respuestas - Lección 2

## 1. Consultas a una sola tabla

1. Obtener todos los registros de la tabla clientes.
2. Obtener el nombre y ciudad de todos los clientes que vivan en Valparaiso.
3. Obtener el cliente con id = 3.
4. Usar COUNT() para contar cuantos clientes hay en total.
5. Obtener todas las ciudades distintas en las que hay clientes (DISTINCT).
6. Agrupar clientes por ciudad y contar cuantos hay en cada una.

consultas realizadas en el archivo consultas_sql.sql.

## 2. Consultas entre varias tablas

### ¿Qué es un modelo de datos y para que sirve en bases relacionales?

Un modelo de datos representa de manera estructurada la informacion y relaciones entre sus entidades (por ejemplo, clientes y pedidos). En las bases de datos relacionales sirve para definir como se organizaran las tablas, sus columnas, reglas e interacciones, permitiendo que los datos sean consistentes, faciles de consultar y mantenibles en el tiempo.

### ¿Qué es una clave foranea y que garantiza?

Una clave foranea es un campo de una tabla que referencia la clave primaria de otra tabla. Su función es conectar ambas tablas y garantizar la integridad referencial: no se pueden registrar relaciones inválidas (por ejemplo, un pedido asociado a un cliente que no existe).

