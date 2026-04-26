# Comentarios - Lección 4

## 1. Creacion de tablas

Las tablas solicitadas se definen asi:

```sql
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
```

### Que es una clave primaria y por que se usa en `id`

Una clave primaria es un campo que identifica de forma unica cada registro de una tabla. Se usa en `id` porque permite distinguir cada fila sin ambiguedad, evita duplicados y facilita las relaciones con otras tablas.

### Que significa `NOT NULL`

`NOT NULL` indica que un campo debe tener obligatoriamente un valor. No se permite dejarlo vacio o en `NULL`.

### Que relacion existe entre `empleados` y `departamentos`

La relacion es de muchos a uno: muchos empleados pueden pertenecer a un mismo departamento. En `empleados`, el campo `departamento_id` es una clave foranea que referencia `departamentos(id)`, lo que garantiza integridad referencial.

## 2. Modificar tablas existentes

### Agregar nuevas columnas

```sql
ALTER TABLE empleado
ADD COLUMN fecha_ingreso DATE;

ALTER TABLE departamento
ADD COLUMN ubicacion VARCHAR(100);
```

### Hacer que `correo` no permita nulos

```sql
ALTER TABLE empleado
ALTER COLUMN correo SET NOT NULL;
```

Antes de ejecutar esta sentencia, hay que asegurarse de que no existan filas con `correo = NULL`, porque en ese caso PostgreSQL rechazara el cambio.

### Intentar modificar una clave primaria y que ocurre

Ejemplo de intento:

```sql
ALTER TABLE empleado
ALTER COLUMN id TYPE VARCHAR(20);
```

O incluso intentar cambiar la clave primaria directamente. En general, modificar una clave primaria no es un cambio simple, porque la columna puede estar referenciada por claves foraneas y por la propia restriccion `PRIMARY KEY`. PostgreSQL puede impedir el cambio o exigir eliminar/recrear restricciones antes de hacerlo.

## 3. Eliminar y truncar tablas

### Eliminar la tabla `empleados`

Como `empleados` depende de `departamentos` mediante una clave foranea, la tabla `empleados` puede eliminarse directamente sin romper la referencia hacia arriba:

```sql
DROP TABLE IF EXISTS empleado;
```

Si despues se quisiera eliminar `departamentos`, primero habria que eliminar `empleados` o usar `CASCADE` con cuidado.

### Tabla temporal de prueba y `TRUNCATE`

```sql
CREATE TEMP TABLE prueba_temporal (
    id SERIAL PRIMARY KEY,
    nombre VARCHAR(50)
);

INSERT INTO prueba_temporal (nombre) VALUES
('Registro 1'),
('Registro 2');

TRUNCATE TABLE prueba_temporal;
```

`TRUNCATE` elimina rapidamente todos los registros de la tabla, dejando la estructura vacia.

### Diferencia entre `DELETE` y `TRUNCATE`

`DELETE` elimina filas una por una y permite usar condiciones con `WHERE`. `TRUNCATE` borra todos los registros de una vez, es mas rapido y no suele permitir filtrar filas individuales. En general, `DELETE` es mas flexible y `TRUNCATE` es mas eficiente para vaciar tablas completas.
