export const actualizarContador = (carrito) => {
  const contador = document.getElementById("contador-carrito");
  if (contador) {
    const totalUnidades = carrito.reduce((acc, item) => acc + (item.cantidad || 1), 0);
    contador.textContent = totalUnidades;
  }
};

export const mostrarMensaje = (texto, icono = "success") => {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: icono,
      title: texto,
      background: "#16111f",
      color: "#f3e8ff",
      iconColor: "#a855f7",
      showConfirmButton: false,
      timer: 2000,
    });
  } else {
    alert(texto);
  }
};
