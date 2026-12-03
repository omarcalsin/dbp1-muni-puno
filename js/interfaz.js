const botonMenu = document.querySelector(".navbar-burger");
const menuPrincipal = document.getElementById(botonMenu.getAttribute("aria-controls"));

function mostrarMenu(abierto) {
  botonMenu.classList.toggle("is-active", abierto);
  menuPrincipal.classList.toggle("is-active", abierto);
  botonMenu.setAttribute("aria-expanded", String(abierto));
}

botonMenu.addEventListener("click", () => {
  mostrarMenu(botonMenu.getAttribute("aria-expanded") === "false");
});

const dialogo = document.getElementById("modalAtencion");
const abrirAtencion = document.getElementById("abrir-atencion");
abrirAtencion.addEventListener("click", () => dialogo.showModal());
dialogo.querySelectorAll("[data-cerrar]").forEach((boton) => {
  boton.addEventListener("click", () => dialogo.close());
});
