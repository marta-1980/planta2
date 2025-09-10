



function agregarAlCarrito(nombre, precio) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    let producto = {
        nombre: nombre,
        precio: precio
    };

    carrito.push(producto);
    localStorage.setItem("carrito", JSON.stringify(carrito));

    alert(`${nombre} agregado al carrito`);
}