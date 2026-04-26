Diagrama para actividad final portafolio
Se generan 4 tablas: Usuario, Compra, Detalle_Compra y Producto.

Cada tabla tiene su PK (llave primaria), la cual nos sirve para conectar y referenciar la información en las otras tablas. En el diseño se indica qué tipo de datos usa cada columna y cuáles son obligatorios (que no pueden ser nulos). Se da por hecho que tanto las FK (llaves foráneas) como las PK ya cumplen con este requisito de no ser nulas para que la conexión funcione bien.

Concluyendo:

Relación Usuario - Compra: Un mismo usuario puede hacer muchas compras en diferentes momentos, pero cada compra individual le pertenece solo a un usuario. Esto lo logramos usando el id_usuario como FK dentro de la tabla de compras.

Relación Muchos a Muchos: Como una compra puede llevar muchos productos distintos, y a su vez un producto puede ser vendido en muchas compras diferentes, creamos la tabla Detalle_Compra. Esta tabla sirve como un puente para unir las dos partes y soluciona el problema de la cardinalidad de "muchos a muchos", permitiendo además anotar cuánta cantidad de cada cosa se llevó el cliente.

Cálculos y Totales: Gracias a esta estructura, es fácil calcular el subtotal y el IVA de cada pedido. Al tener el precio guardado en el detalle, podemos saber cuánto costó el producto en ese momento exacto, aunque el precio original en la tabla Producto cambie después (como cuando aplicamos el descuento de oferta de verano).

Control de Stock: El modelo también nos permite avisar cuando quedan pocos productos. Al cruzar la tabla de productos con las ventas, el sistema puede identificar cuáles tienen un "stock crítico" (5 unidades o menos) para saber cuándo hay que reponer mercadería.

