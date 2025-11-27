/*1. Cambiar el color de fondo con un botón*/
const colorAleatorio = () => {
    const letras = `0123456789ABCDEF`;
    let color = `#`;

    for (let i = 0; i < 6; i++) {
        color += letras[Math.floor(Math.random() * 16)];
    }
    return color;
}

const btnExc1 = document.getElementById("btnExc1");
btnExc1.addEventListener("click", () => {
    const nuevoColor = colorAleatorio();
    document.body.style.backgroundColor = nuevoColor;
    document.getElementById("color").textContent = `Color actual: ${nuevoColor}`;
});

/*2. Validador de formulario simple*/

const formExc2 = document.getElementById("formExc2");
formExc2.addEventListener("submit", (e) => {
    e.preventDefault();
    formExc2.querySelectorAll(".error").forEach(e => e.remove());

    const nombre = document.getElementById("inputNombreExc2");
    const email = document.getElementById("inputEmailExc2");
    let valido = true;

    const nombreVacio = !nombre.value.trim();
    nombre.classList.toggle("input-error", nombreVacio);

    if (nombreVacio) {
        valido = false;
        const spanExc2_1 = document.createElement("span");
        spanExc2_1.textContent = "El nombre está vacío.";
        spanExc2_1.className = "error";
        nombre.parentElement.appendChild(spanExc2_1);
    }

    const emailVacio = !email.value.trim();
    const emailSinArroba = !email.value.includes("@");
    email.classList.toggle("input-error", emailVacio || emailSinArroba);
    
    if (emailVacio) {
        valido = false;
        const spanExc2_2 = document.createElement("span");
        spanExc2_2.textContent = "El email está vacío.";
        spanExc2_2.className = "error";
        email.parentElement.appendChild(spanExc2_2);
    } else if (emailSinArroba) {
        valido = false;
        const spanExc2_3 = document.createElement("span");
        spanExc2_3.textContent = `El email no incluye "@"`;
        spanExc2_3.className = "error";
        email.parentElement.appendChild(spanExc2_3);
    }

    if (valido) {
        alert("Formulario enviado correctamente");
        formExc2.reset();
    }
});

/*3. Un menú desplegable (dropdown) interactivo*/

const btnMenu = document.getElementById("btnMenu");
const dropdownMenu = document.getElementById("dropdownMenu");

btnMenu.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle("show");
});

document.addEventListener("click", (e) => {
    if (!dropdownMenu.contains(e.target) && e.target !== btnMenu) {
        dropdownMenu.classList.remove("show");
    }
});

dropdownMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        dropdownMenu.classList.remove("show");
    });
});

/*4. Galería de imágenes con miniaturas*/

const imagenGrande = document.getElementById("imagenGrande");
const miniaturas = document.querySelectorAll(".miniatura");

miniaturas.forEach(miniatura => {
    miniatura.addEventListener("click", () => {
        imagenGrande.src = miniatura.src;
        miniaturas.forEach(m => m.classList.remove("active"));
        miniatura.classList.add("active");
    });
});

/*5. Contador con botones + y –*/

const numeroContador = document.getElementById("numeroContador");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");
const btnReset = document.getElementById("btnReset");

let contador = 0;

function actualizarContador() {
    numeroContador.textContent = contador;
    numeroContador.classList.remove("negativo", "positivo");
    
    if (contador < 0) {
        numeroContador.classList.add("negativo");
    } else if (contador > 0) {
        numeroContador.classList.add("positivo");
    }
}

btnSumar.addEventListener("click", () => {
    contador++;
    actualizarContador();
});

btnRestar.addEventListener("click", () => {
    contador--;
    actualizarContador();
});

btnReset.addEventListener("click", () => {
    contador = 0;
    actualizarContador();
});