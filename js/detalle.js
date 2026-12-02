import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

actualizarContador(obtenerCarrito());

const contenedorDetalle = document.getElementById("detalle-servicio");
const params = new URLSearchParams(window.location.search);
const servicioId = params.get("id");

fetch("../data/servicios.json")
  .then((res) => res.json())
  .then((data) => {
    const servicio = data.find((item) => item.id === servicioId) || data;

    const img = document.createElement("img");
    img.src = `../${servicio.img}`;
    img.alt = servicio.nombre;

    const info = document.createElement("div");
    info.classList.add("detalle-info");

    const titulo = document.createElement("h1");
    titulo.textContent = servicio.nombre;

    const duracion = document.createElement("span");
    duracion.classList.add("detalle-duracion");
    duracion.textContent = `Duración estimada: ${servicio.duracion}`;

    const descripcion = document.createElement("p");
    descripcion.classList.add("detalle-descripcion");
    descripcion.textContent = servicio.descripcion;

    const precio = document.createElement("p");
    precio.classList.add("detalle-precio");
    precio.textContent = `$${servicio.precio}`;

    const boton = document.createElement("button");
    boton.type = "button";
    boton.classList.add("btn");
    boton.textContent = "Comprar / Agregar servicio";

    boton.addEventListener("click", () => {
      agregarAlCarrito(servicio);
    });

    info.appendChild(titulo);
    info.appendChild(duracion);
    info.appendChild(descripcion);
    info.appendChild(precio);
    info.appendChild(boton);

    contenedorDetalle.appendChild(img);
    contenedorDetalle.appendChild(info);
  })
  .catch((err) => console.error("Error cargando detalle:", err));
