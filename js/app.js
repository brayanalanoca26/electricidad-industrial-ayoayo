
const menuBoton = document.getElementById("menuBoton");
const menu = document.getElementById("menu");

function cerrarMenu() {
    menu.classList.remove("abierto");
    menuBoton.setAttribute("aria-expanded", "false");
}

menuBoton.addEventListener("click", () => {
    const abierto = menu.classList.toggle("abierto");

    menuBoton.setAttribute(
        "aria-expanded",
        String(abierto)
    );
});

document.querySelectorAll("#menu a").forEach(enlace => {
    enlace.addEventListener("click", cerrarMenu);
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        cerrarMenu();
    }
});
