import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarrito as vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export const agregarAlCarrito = (producto) => {
  //usamos la funcion que pide el carrito al localStorage
  const carrito = obtenerCarrito();
  carrito.push(producto);

  // usamos la funcion que guarda el carrito en el localStorage
  guardarCarrito(carrito);

  //actualizamos el contador del carrito
  actualizarContador(carrito.length);
  mostrarMensaje("Producto agregado al carrito", "success");
};
export const eliminarProducto = (indice) => {
  //Eliminar un producto del array

  const carrito = obtenerCarrito();
  carrito.splice(indice, 1);

  guardarCarrito(carrito);
  actualizarContador(carrito.length);
  mostrarMensaje("Producto eliminado del carrito", "info");
};

export const vaciarCarrito = () => {
  vaciarCarritoStorage();
  actualizarContador(0);
  mostrarMensaje("Carrito vaciado", "info");

  // const confirmacion = confirm("¿Estás seguro de que deseas vaciar el carrito?");
  // if (confirmacion) {
  //     vaciarCarritoStorage();
  //     actualizarContador([]);
  //     mostrarMensaje("Carrito vaciado", "info");
  // } else {
  //     mostrarMensaje("Acción cancelada", "info");
  // }
};
