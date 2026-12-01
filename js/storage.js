const KEY = "carrito";

export const guardarCarrito = (carrito) => {
  //Convertimos a jsonantes de guardarlo en el localStorage
  localStorage.setItem(KEY, JSON.stringify(carrito));
};

export const obtenerCarrito = () => {
  //Convertimos a js para obtener los datos con parse
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const vaciarCarrito = () => {
  localStorage.removeItem(KEY);
};
