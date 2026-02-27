// Seleccionar elementos
const inputNombre = document.querySelector('input[placeholder="Nombre completo"]');
const inputProfesion = document.querySelector('input[placeholder="Cargo o Profesión"]');
const inputColor = document.querySelector('input[type="color"]');
const selectFuente = document.querySelector('select');
const botonModo = document.querySelector('button');

const tarjeta = document.querySelector('.tarjeta');
const banner = document.querySelector('.banner');
const nombreTarjeta = document.querySelector('.tarjeta h2');
const profesionTarjeta = document.querySelector('.tarjeta p');

let modoOscuro = false;

// Cambiar nombre en tiempo real
inputNombre.addEventListener('input', function() {
    nombreTarjeta.textContent = inputNombre.value || "Tu Nombre Aquí";
});

// Cambiar profesión en tiempo real
inputProfesion.addEventListener('input', function() {
    profesionTarjeta.textContent = inputProfesion.value || "Desarrollador Web";
});

// Cambiar color del banner
inputColor.addEventListener('input', function() {
    banner.style.background = inputColor.value;
});

// Cambiar tipo de letra
selectFuente.addEventListener('change', function() {
    if (selectFuente.value.includes("Sans")) {
        tarjeta.style.fontFamily = "Arial, sans-serif";
    } else if (selectFuente.value.includes("Serif")) {
        tarjeta.style.fontFamily = "Georgia, serif";
    } else if (selectFuente.value.includes("Monospace")) {
        tarjeta.style.fontFamily = "Courier New, monospace";
    }
});

// Cambiar modo claro / oscuro
const panel = document.querySelector('.panel-control');

botonModo.addEventListener('click', function() {
    modoOscuro = !modoOscuro;

    if (modoOscuro) {
        document.body.style.background = "#1e1e1e";
        
        tarjeta.style.background = "#2c2f33";
        tarjeta.style.color = "white";

        panel.style.background = "#2c2f33";
        panel.style.color = "white";

    } else {
        document.body.style.background = "#e5e5e5";
        
        tarjeta.style.background = "white";
        tarjeta.style.color = "black";

        panel.style.background = "white";
        panel.style.color = "black";
    }
});