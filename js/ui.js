export const actualizarContador = (contador) => {
  const contadorElement = document.getElementById("contador");
  if (contadorElement) {
    contadorElement.textContent = contador;
  }
};

export const mostrarMensaje = (mensaje, tipo) => {
  alert(mensaje);
};
