import { obtenerCarrito } from "./storage.js";

import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";

import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito.length);

  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");

  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";

  // sino hay productos en el carrito.
  if (carrito.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.textContent = "El carrito está vacío.";
    contenedor.appendChild(mensaje);

    // IMPORTANTE: sin el return, la funcion no corta e intenta renderizar tarjetas
    // El return corta por completo la funcion "renderizar Carrito" y no sigue ejecutando el resto del codigo

    return;
  } else {
    carrito.forEach((producto, indice) => {
      const tarjeta = document.createElement("article");
      tarjeta.classList.add("card", "text-dark");

      const img = document.createElement("img");

      img.src = `../${producto.imagen}`;
      img.alt = producto.nombre;

      const titulo = document.createElement("h3");
      titulo.textContent = producto.nombre;

      const precio = document.createElement("p");
      precio.textContent = `$${producto.precio}`;

      const botonEliminar = document.createElement("button");
      botonEliminar.classList.add("btn", "btn-danger");
      botonEliminar.classList.add("btn-eliminar-carrito");
      botonEliminar.textContent = "Eliminar producto";

      botonEliminar.addEventListener("click", () => {
        eliminarProducto(indice);
        renderizarCarrito();
      });

      tarjeta.appendChild(img);
      tarjeta.appendChild(titulo);
      tarjeta.appendChild(precio);
      tarjeta.appendChild(botonEliminar);
      contenedor.appendChild(tarjeta);
    });

    const botonVaciar = document.createElement("button");
    botonVaciar.classList.add("btn", "btn-warning");
    botonVaciar.textContent = "Vaciar carrito";

    botonVaciar.addEventListener("click", () => {
      vaciarCarrito();
      renderizarCarrito();
    });

    divAcciones.appendChild(botonVaciar);
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderizarCarrito();
});
