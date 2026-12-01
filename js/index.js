// Funciones para enviar objetos al carrito
import { actualizarContador } from "./ui.js";
import { obtenerCarrito } from "./storage.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

const renderizarProductos = () => {
  // Agregamos el div para meter la tarjeta
  const contenedor = document.getElementById("contenedor-productos");

  fetch("./data/productos.json")
    .then((response) => response.json())
    .then((data) => {
      data.forEach((producto) => {
        //Creamos la tarjeta para cada producto
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card", "text-dark");

        // IMPORTANTE: la url de la imagen
        const img = document.createElement("img");
        img.src = `../${producto.imagen}`;
        img.alt = producto.nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio}`;

        const boton = document.createElement("button");
        boton.classList.add("btn", "btn-primary");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", () => {
          agregarAlCarrito(producto);
        });

        // Armamos la estructura de la tarjeta
        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(boton);

        // Agregamos la tarjeta al contenedor
        contenedor.appendChild(tarjeta);
      });
    })
    .catch((error) => {
      console.error("Error al cargar los productos:", error);
    });
};

document.addEventListener("DOMContentLoaded", () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito.length);
  renderizarProductos();
});
