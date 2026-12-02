import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";
import { agregarAlCarrito } from "./funcionesCarrito.js";

const contenedor = document.getElementById("contenedor-tarjetas");
actualizarContador(obtenerCarrito());

fetch("./data/servicios.json")
  .then((res) => res.json())
  .then((data) => {
    const fragmento = document.createDocumentFragment();

    data.forEach((servicio) => {
      const tarjeta = document.createElement("article");
      tarjeta.classList.add("card");

      const enlaceDetalle = document.createElement("a");
      enlaceDetalle.href = `./pages/servicio.html?id=${servicio.id}`;
      enlaceDetalle.classList.add("card-link");

      const img = document.createElement("img");
      img.src = `./${servicio.img}`;
      img.alt = servicio.nombre;

      const titulo = document.createElement("h3");
      titulo.textContent = servicio.nombre;

      const verMas = document.createElement("span");
      verMas.classList.add("ver-detalle");
      verMas.textContent = "Ver descripción";

      enlaceDetalle.appendChild(img);
      enlaceDetalle.appendChild(titulo);
      enlaceDetalle.appendChild(verMas);

      const precio = document.createElement("p");
      precio.textContent = `$${servicio.precio}`;

      const boton = document.createElement("button");
      boton.type = "button";
      boton.classList.add("btn");
      boton.textContent = "Agregar servicio";

      boton.addEventListener("click", () => {
        agregarAlCarrito(servicio);
      });

      tarjeta.appendChild(enlaceDetalle);
      tarjeta.appendChild(precio);
      tarjeta.appendChild(boton);

      fragmento.appendChild(tarjeta);
    });

    contenedor.appendChild(fragmento);
  })
  .catch((err) => console.error("Error cargando los servicios:", err));
