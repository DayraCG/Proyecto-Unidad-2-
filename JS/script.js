document.getElementById("start-btn").addEventListener("click", () => {
    // Ocultar pantalla inicial
    document.querySelector(".container-start").style.display = "none";

    // Mostrar preguntas
    document.querySelector(".card-block").style.display = "block";
});
var preguntas = [
    "¿Qué buscas en un compañero?",
    "¿Cómo es tu espacio en casa?",
    "¿Qué tanta energía tienes para pasear?",
    "¿Qué te emociona más al ver un perrito en el refugio?"
];

var opciones = [
    ["Amor y compañía constante 💕", "Alegría y juego 🎾", "Aventura y protección 🛡️"],
    ["Pequeño, como un depa 🏢", "Normal, una casita cómoda 🏠", "Grande, con patio o campo 🌳"],
    ["Caminatas cortas 🚶", "Paseos medianos diarios 🚶‍♂️🐕", "Largos recorridos y correr 🏃"],
    ["Que me mire con ojitos tiernos 🥺", "Que mueva la cola y quiera jugar 🐶", "Que se vea fuerte pero dulce 🐺"]
];

let puntajePorOpcion = [
    [4, 5, 2],
    [4, 5, 2],
    [4, 5, 2],
    [4, 5, 2]
];

// --- NUEVO: resultados según puntaje total ---
let resultados = [
    { rango: [8, 12], texto: "Tu perrito ideal es un Chihuahua 🐶, pequeño y cariñoso." },
    { rango: [13, 16], texto: "Tu perrito ideal es un Beagle 🐕, alegre y juguetón." },
    { rango: [17, 20], texto: "Tu perrito ideal es un Labrador 🦮, activo y protector." }
];

var puntaje = 0;
var i = 0;

function actualizarPuntaje(indiceOpcion) {
    puntaje = puntaje + puntajePorOpcion[i][indiceOpcion];
    i = i + 1;

    if (i < preguntas.length) {
        siguientePregunta();
    } else {
        // --- Aquí se calcula el resultado final ---
        let mensaje = "No encontramos resultado.";

        for (let r of resultados) {
            if (puntaje >= r.rango[0] && puntaje <= r.rango[1]) {
                mensaje = r.texto;
                break;
            }
        }

        alert(mensaje + " (Tu puntaje fue: " + puntaje + ")");
    }
}

function siguientePregunta() {
    document.getElementById("pregunta").innerHTML = preguntas[i];
    document.getElementById("op1").innerHTML = opciones[i][0];
    document.getElementById("op2").innerHTML = opciones[i][1];
    document.getElementById("op3").innerHTML = opciones[i][2];
}

siguientePregunta();

document.getElementById("op1").addEventListener("click", function () {
    actualizarPuntaje(0); // 👈 aquí corregido con índice 0
});
document.getElementById("op2").addEventListener("click", function () {
    actualizarPuntaje(1);
});
document.getElementById("op3").addEventListener("click", function () {
    actualizarPuntaje(2);
});

//mensajeee
document.addEventListener("DOMContentLoaded", () => {
    const message = document.createElement("div");
    message.className = "floating-message";
    message.textContent = "¡Hola! 👋 Completa el formulario y cuéntanos sobre tu proyecto";

    document.body.appendChild(message);
    //durante 6 segundos
    setTimeout(() => {
        message.style.opacity = "0";
        message.style.transform = "translateY(-10px)";
    }, 6000);
});



