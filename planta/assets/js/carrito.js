//  Contador
function actualizarContadorCarrito() {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    let contador = document.getElementById("carrito-count");

    if (contador) {
        contador.textContent = carrito.length;
    }
}

// Cuando cargue la página, actualizar el contador
document.addEventListener("DOMContentLoaded", actualizarContadorCarrito);

// Recuperar carrito desde localStorage o iniciar vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

// Función para mostrar los productos en el carrito
function mostrarCarrito() {
    let lista = document.getElementById("lista-productos");
    lista.innerHTML = "";

    let total = 0;

    carrito.forEach((prod, index) => {
        let li = document.createElement("li");
        li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");

        li.innerHTML = `
            <span>${prod.nombre}</span>
            <span>$${prod.precio}</span>
            <button class="btn btn-sm btn-danger" onclick="eliminarProducto(${index})">❌</button>
        `;

        lista.appendChild(li);
        total += prod.precio; // acumular el precio
    });

    // Mostrar cantidad en el contador del carrito
    document.getElementById("carrito-count").textContent = carrito.length;

    // Mostrar el total al final de la lista
    let totalLi = document.createElement("li");
    totalLi.classList.add("list-group-item", "d-flex", "justify-content-between", "fw-bold");
    totalLi.innerHTML = `<span>Total</span> <span>$${total}</span>`;
    lista.appendChild(totalLi);
}

// Función para vaciar todo el carrito
function vaciarCarrito() {
    carrito = [];
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

// Función para eliminar un producto individual
function eliminarProducto(index) {
    carrito.splice(index, 1);
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito();
}

// Mostrar carrito al cargar la página
document.addEventListener("DOMContentLoaded", mostrarCarrito);
