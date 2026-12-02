import { cambiarCantidad, eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor = document.getElementById("contenedor-carrito");
  const divAcciones = document.getElementById("acciones-carrito");
  const divResumen = document.getElementById("resumen-carrito");

  contenedor.innerHTML = "";
  divAcciones.innerHTML = "";
  if (divResumen) divResumen.innerHTML = "";

  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "Todavía no seleccionaste ningún servicio";
    contenedor.appendChild(mensaje);
    return;
  }

  let total = 0;
  const fragmento = document.createDocumentFragment();

  carrito.forEach((servicio, index) => {
    const cantidad = servicio.cantidad || 1;
    const subtotal = servicio.precio * cantidad;
    total += subtotal;

    const tarjeta = document.createElement("article");
    tarjeta.classList.add("card");

    const img = document.createElement("img");
    img.src = `../${servicio.img}`;
    img.alt = servicio.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = servicio.nombre;

    const precio = document.createElement("p");
    precio.textContent = `$${subtotal} ($${servicio.precio} c/u)`;

    const controles = document.createElement("div");
    controles.classList.add("controles-cantidad");

    const btnRestar = document.createElement("button");
    btnRestar.type = "button";
    btnRestar.classList.add("btn-cantidad");
    btnRestar.textContent = "-";
    btnRestar.setAttribute("aria-label", "Disminuir cantidad");
    btnRestar.addEventListener("click", () => {
      cambiarCantidad(index, -1);
      renderizarCarrito();
    });

    const textoCant = document.createElement("span");
    textoCant.classList.add("cantidad-texto");
    textoCant.textContent = cantidad;

    const btnSumar = document.createElement("button");
    btnSumar.type = "button";
    btnSumar.classList.add("btn-cantidad");
    btnSumar.textContent = "+";
    btnSumar.setAttribute("aria-label", "Aumentar cantidad");
    btnSumar.addEventListener("click", () => {
      cambiarCantidad(index, 1);
      renderizarCarrito();
    });

    controles.appendChild(btnRestar);
    controles.appendChild(textoCant);
    controles.appendChild(btnSumar);

    const btnEliminar = document.createElement("button");
    btnEliminar.type = "button";
    btnEliminar.classList.add("btn", "btn-eliminar-carrito");
    btnEliminar.textContent = "Eliminar servicio";
    btnEliminar.addEventListener("click", () => {
      eliminarProducto(index);
      renderizarCarrito();
    });

    tarjeta.appendChild(img);
    tarjeta.appendChild(titulo);
    tarjeta.appendChild(precio);
    tarjeta.appendChild(controles);
    tarjeta.appendChild(btnEliminar);

    fragmento.appendChild(tarjeta);
  });

  contenedor.appendChild(fragmento);

  if (divResumen) {
    divResumen.textContent = `Total estimado: $${total}`;
  }

  const btnVaciar = document.createElement("button");
  btnVaciar.type = "button";
  btnVaciar.classList.add("btn", "btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar selección";
  btnVaciar.addEventListener("click", () => {
    vaciarCarrito();
    renderizarCarrito();
  });

  const btnComprar = document.createElement("button");
  btnComprar.type = "button";
  btnComprar.classList.add("btn", "btn-comprar-carrito");
  btnComprar.textContent = "Simular Compra";
  btnComprar.addEventListener("click", () => {
    Swal.fire({
      icon: "success",
      title: "¡Compra simulada con éxito!",
      text: `Total abonado: $${total}. ¡Gracias por elegir Nocturna Nails Studio!`,
      background: "#16111f",
      color: "#f3e8ff",
      iconColor: "#a855f7",
      confirmButtonColor: "#7e22ce",
    }).then(() => {
      vaciarCarrito();
      renderizarCarrito();
    });
  });

  divAcciones.appendChild(btnVaciar);
  divAcciones.appendChild(btnComprar);
};

renderizarCarrito();
