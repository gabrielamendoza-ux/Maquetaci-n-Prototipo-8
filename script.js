// selecciona todas las cajas
const cajas = document.queryselectorAll(
    ".logo, .icon, .search, .btn, mini, .card, .thumb, .content, .foot-card"
);

cajas.forEach(caja => {

    caja.addEventListener("click", () => {

        // reinicia animación
        caja.classList.remove("rebote");
        void caja.offsetwidth;

        // agrega rebote
        caja.classList.add(" rebote");
    });
});