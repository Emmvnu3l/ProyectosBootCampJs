# Transacciones

## ¿Qué es una transacción en bases de datos y por qué es importante?

Una transacción es un conjunto de operaciones SQL que se ejecutan como una sola unidad de trabajo. Es importante porque permite mantener la integridad de los datos: o se aplican todos los cambios, o no se aplica ninguno. Esto evita estados inconsistentes cuando ocurre un error o una interrupcion durante el proceso.

## Propiedades ACID

### Atomicidad

Significa que la transaccion se ejecuta completa o no se ejecuta. Si una parte falla, todo se revierte.

### Consistencia

Garantiza que la base de datos pase de un estado válido a otro estado válido, respetando reglas, claves foraneas y restricciones.

### Aislamiento

Indica que una transacción no debe interferir con otra mientras esta en proceso. Cada transacción debe comportarse como si fuera la única ejecutandose.

### Durabilidad

Una vez confirmada la transacción con `COMMIT`, los cambios quedan guardados permanentemente, incluso si ocurre una falla despúes.

## Ejercicio en SQL

Nota: en el enunciado aparece `pedidos`; si en tu base la tabla se llama `pedido`, debes usar ese nombre.

```sql
BEGIN;
UPDATE pedido SET total = 0 WHERE id = 1;
ROLLBACK;
```
### visualización de pedidos:
![alt text](image.png)

### implementación del bloque sql:
![alt text](image-1.png)

### resultado:
![alt text](image-2.png)

Resultado esperado: el `UPDATE` no queda guardado porque `ROLLBACK` deshace toda la transacción. Al verificar, el total del pedido con id = 1 sigue con su valor anterior.

```sql
BEGIN;
DELETE FROM pedido WHERE id = 2;
COMMIT;
```
### implementación del bloque sql:
![alt text](image-3.png)

### resultado:
![alt text](image-4.png)

Resultado esperado: el pedido con id = 2 se elimina de forma definitiva porque `COMMIT` confirma la transacción y guarda el cambio.

## Diferencia entre ROLLBACK y COMMIT

La diferencia principal es que `ROLLBACK` cancela los cambios realizados dentro de la transaccion y restaura el estado anterior, mientras que `COMMIT` confirma esos cambios y los deja guardados en la base de datos.
