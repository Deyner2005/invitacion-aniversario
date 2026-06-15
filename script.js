function mostrarPantalla(numero) {

    document.querySelectorAll(".pantalla")
        .forEach(p => p.classList.remove("activa"));

    document.getElementById("pantalla" + numero)
        .classList.add("activa");
}

const botonSi = document.getElementById("si");
const botonNo = document.getElementById("no");

botonSi.addEventListener("click", () => {

    mostrarPantalla(5);

    for (let i = 0; i < 30; i++) {
        crearCorazon();
    }
});

botonNo.addEventListener("mouseover", () => {

    botonNo.style.position = "absolute";

    botonNo.style.left =
        Math.random() * (window.innerWidth - 100) + "px";

    botonNo.style.top =
        Math.random() * (window.innerHeight - 50) + "px";
});

const contenedor = document.getElementById("corazones");

function crearCorazon() {

    const corazon = document.createElement("div");

    corazon.className = "corazon";

    corazon.innerHTML = "❤️";

    corazon.style.left = Math.random() * 100 + "vw";

    corazon.style.fontSize =
        Math.random() * 20 + 20 + "px";

    contenedor.appendChild(corazon);

    setTimeout(() => {
        corazon.remove();
    }, 6000);
}

setInterval(crearCorazon, 500);