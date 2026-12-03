const botonMenu = document.querySelector("button[aria-controls='menuPrincipal']");
const menu = document.getElementById("menuPrincipal");

botonMenu.addEventListener("click", () => {
  const abierto = botonMenu.getAttribute("aria-expanded") === "false";
  botonMenu.setAttribute("aria-expanded", String(abierto));
  menu.classList.toggle("hidden", !abierto);
  menu.classList.toggle("flex", abierto);
});

const dialogo = document.getElementById("modalAtencion");
document.getElementById("abrir-atencion").addEventListener("click", () => dialogo.showModal());
dialogo.querySelectorAll("[data-cerrar]").forEach((boton) => {
  boton.addEventListener("click", () => dialogo.close());
});
