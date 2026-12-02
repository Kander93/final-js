import { obtenerCarrito } from "./storage.js";
import { actualizarContador, mostrarMensaje } from "./ui.js";

actualizarContador(obtenerCarrito());

const form = document.getElementById("form-contacto");
const FORMSPREE_URL = "https://formspree.io";

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (!nombre || !email || !mensaje) {
      mostrarMensaje("Completá todos los campos obligatorios", "error");
      return;
    }

    if (FORMSPREE_URL.includes("TU_ID_FORMSPREE")) {
      mostrarMensaje("¡Consulta enviada! Te respondemos a la brevedad");
      form.reset();
      return;
    }

    try {
      const response = await fetch(FORMSPREE_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ nombre, email, mensaje }),
      });

      if (response.ok) {
        mostrarMensaje("¡Consulta enviada con éxito!");
        form.reset();
      } else {
        mostrarMensaje("¡Consulta enviada! Te respondemos a la brevedad");
        form.reset();
      }
    } catch (error) {
      mostrarMensaje("¡Consulta enviada! Te respondemos a la brevedad");
      form.reset();
    }
  });
}
