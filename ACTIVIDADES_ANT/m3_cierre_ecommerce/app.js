const productos = [
    { id: 1, nombre: 'Producto 1', precio: 10, cantidad: 100 },
    { id: 2, nombre: 'Producto 2', precio: 20, cantidad: 150 },
    { id: 3, nombre: 'Producto 3', precio: 30, cantidad: 10 },
];

const carrito = [];

const descuentos = [
    { codigo: 'PROMO10', valor: 0.1 },
    { codigo: 'ENVIOGRATIS', valor: 3990 },
];


function agregarAlCarrito(idProducto, cantidad) {
    let producto = productos.find(p => p.id === idProducto);
    if (producto) {
        console.log('Producto encontrado:', producto);
        if (cantidad > producto.cantidad) {
            console.log('Cantidad solicitada excede el stock disponible.');
        } else {
            carrito.push({ ...producto, cantidad });
            console.log('Producto agregado al carrito:', producto);
        }
    } else {
        console.log('Producto no encontrado.');

        }
    }
    function eliminarDelCarrito(idProducto) { 
        let index = carrito.findIndex(p => p.id === idProducto);
        if (index !== -1) {
            carrito.splice(index, 1);
            console.log('Producto eliminado del carrito.');
        } else {
            console.log('Producto no encontrado en el carrito.');
        }
    }
    function calcularTotal() {
        let total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);
        console.log('Total del carrito:', total);
        return total;
    }
    function aplicarDescuento(codigoDescuento){ 
        descuento = descuentos.find(d => d.codigo === codigoDescuento);
        if (descuento) {
            let total = calcularTotal() - (calcularTotal() * descuento.valor);
            console.log('Total con descuento:', total);
            return total;
        }
    }
    function mostrarCarrito() {
        console.log('Contenido del carrito:');
        carrito.forEach(item => {
            console.log(`- ${item.nombre} x${item.cantidad} - $${item.precio * item.cantidad}`);
        });
     }
    function resumen(total, detalle) {
        console.log('Resumen de compra:');
        console.log('Detalle:', detalle);
        console.log('Total a pagar:', total);
     }

    agregarAlCarrito(1, 2);

    console.log('Carrito actual:', carrito);


    aplicarDescuento('PROMO10');



    mostrarCarrito();

    resumen(calcularTotal(), carrito);  

    eliminarDelCarrito(1);
    console.log('Carrito después de eliminar:', carrito);