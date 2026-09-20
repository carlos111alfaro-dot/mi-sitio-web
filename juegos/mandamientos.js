// ==========================================
// LOS 10 MANDAMIENTOS
// ==========================================

const mandamientos = [

    {
        id: 1,
        texto: "Amar a Dios sobre todas las cosas."
    },

    {
        id: 2,
        texto: "No tomar el santo nombre de Dios en vano."
    },

    {
        id: 3,
        texto: "Santificar los días del señor."
    },

    {
        id: 4,
        texto: "Honrar padre y madre."
    },

    {
        id: 5,
        texto: "No matar."
    },

    {
        id: 6,
        texto: "No cometer acciones impuras."
    },

    {
        id: 7,
        texto: "No robar."
    },

    {
        id: 8,
        texto: "No levantar falsotestimonio ni mentir."
    },

    {
        id: 9,
        texto: "No consentir en deseos impuros."
    },

    {
        id: 10,
        texto: "No codiciar bienes ajenos."
    }

];


// ==========================================
// VARIABLES
// ==========================================

let listaActual = [];

let elementoArrastrado = null;

let puntos = 0;

let vidas = 3;

let tiempo = 90;

let correctos = 0;

let temporizador;


// ==========================================
// MEZCLAR
// ==========================================

function mezclar(array) {

    return [...array].sort(
        () => Math.random() - 0.5
    );

}


// ==========================================
// INICIAR
// ==========================================

function iniciarJuego() {

    listaActual =
        mezclar(mandamientos);


    puntos = 0;

    vidas = 3;

    tiempo = 90;

    correctos = 0;


    actualizarMarcadores();

    mostrarMandamientos();

    iniciarTemporizador();


    document
        .getElementById("resultado")
        .classList
        .add("oculto");


    document
        .getElementById("mensaje")
        .textContent =
        "¡Ordena los mandamientos! 💪";

}


// ==========================================
// MOSTRAR
// ==========================================

function mostrarMandamientos() {

    const lista =
        document.getElementById(
            "listaMandamientos"
        );


    lista.innerHTML = "";


    listaActual.forEach(
        (mandamiento, indice) => {

            const tarjeta =
                document.createElement("div");


            tarjeta.className =
                "mandamiento";


            tarjeta.draggable = true;


            tarjeta.dataset.id =
                mandamiento.id;


            tarjeta.innerHTML = `

                <div class="numero">
                    ${indice + 1}
                </div>

                <div class="texto-mandamiento">
                    ${mandamiento.texto}
                </div>

            `;


            tarjeta.addEventListener(
                "dragstart",
                iniciarArrastre
            );


            tarjeta.addEventListener(
                "dragover",
                permitirSoltar
            );


            tarjeta.addEventListener(
                "drop",
                soltarElemento
            );


            tarjeta.addEventListener(
                "dragend",
                terminarArrastre
            );


            lista.appendChild(tarjeta);

        }
    );

}


// ==========================================
// ARRASTRAR
// ==========================================

function iniciarArrastre(evento) {

    elementoArrastrado =
        evento.currentTarget;

    elementoArrastrado
        .classList
        .add("arrastrando");

}


// ==========================================
// PERMITIR SOLTAR
// ==========================================

function permitirSoltar(evento) {

    evento.preventDefault();

}


// ==========================================
// SOLTAR
// ==========================================

function soltarElemento(evento) {

    evento.preventDefault();


    const objetivo =
        evento.currentTarget;


    if (
        elementoArrastrado ===
        objetivo
    ) {

        return;

    }


    const lista =
        document.getElementById(
            "listaMandamientos"
        );


    const tarjetas =
        [...lista.children];


    const posicionArrastrado =
        tarjetas.indexOf(
            elementoArrastrado
        );


    const posicionObjetivo =
        tarjetas.indexOf(
            objetivo
        );


    if (
        posicionArrastrado <
        posicionObjetivo
    ) {

        lista.insertBefore(
            elementoArrastrado,
            objetivo.nextSibling
        );

    } else {

        lista.insertBefore(
            elementoArrastrado,
            objetivo
        );

    }


    actualizarNumeros();

}


// ==========================================
// TERMINAR ARRASTRE
// ==========================================

function terminarArrastre() {

    if (elementoArrastrado) {

        elementoArrastrado
            .classList
            .remove("arrastrando");

    }

    elementoArrastrado = null;

}


// ==========================================
// ACTUALIZAR NÚMEROS
// ==========================================

function actualizarNumeros() {

    const tarjetas =
        document.querySelectorAll(
            ".mandamiento"
        );


    tarjetas.forEach(
        (tarjeta, indice) => {

            tarjeta
                .querySelector(".numero")
                .textContent =
                indice + 1;

        }
    );

}


// ==========================================
// COMPROBAR
// ==========================================

function comprobarOrden() {

    const tarjetas =
        document.querySelectorAll(
            ".mandamiento"
        );


    correctos = 0;


    tarjetas.forEach(
        (tarjeta, indice) => {

            const id =
                Number(
                    tarjeta.dataset.id
                );


            tarjeta
                .classList
                .remove(
                    "correcto",
                    "incorrecto"
                );


            if (
                id ===
                mandamientos[indice].id
            ) {

                tarjeta
                    .classList
                    .add(
                        "correcto"
                    );

                correctos++;

            } else {

                tarjeta
                    .classList
                    .add(
                        "incorrecto"
                    );

            }

        }
    );


    puntos =
        correctos * 100;


    actualizarMarcadores();


    if (correctos === 10) {

        document
            .getElementById("mensaje")
            .textContent =
            "🎉 ¡PERFECTO! Los colocaste todos correctamente.";

        finalizarJuego();

        return;

    }


    vidas--;


    if (vidas <= 0) {

        document
            .getElementById("mensaje")
            .textContent =
            "😢 Te quedaste sin vidas.";

        finalizarJuego();

        return;

    }


    document
        .getElementById("mensaje")
        .textContent =
        `🎯 Tienes ${correctos}/10 correctos. ❤️ Te queda ${vidas} vida(s).`;

}


// ==========================================
// TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    detenerTemporizador();


    temporizador =
        setInterval(() => {

            tiempo--;


            document
                .getElementById("tiempo")
                .textContent =
                tiempo;


            if (tiempo <= 0) {

                document
                    .getElementById("mensaje")
                    .textContent =
                    "⏰ ¡Se acabó el tiempo!";

                finalizarJuego();

            }

        }, 1000);

}


// ==========================================
// DETENER TEMPORIZADOR
// ==========================================

function detenerTemporizador() {

    clearInterval(
        temporizador
    );

}


// ==========================================
// MARCADORES
// ==========================================

function actualizarMarcadores() {

    document
        .getElementById("puntos")
        .textContent =
        puntos;


    document
        .getElementById("vidas")
        .textContent =
        vidas;


    document
        .getElementById("correctos")
        .textContent =
        `${correctos}/10`;


    document
        .getElementById("tiempo")
        .textContent =
        tiempo;

}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarJuego() {

    detenerTemporizador();


    document
        .getElementById("listaMandamientos")
        .style.display =
        "none";


    document
        .querySelector(".controles")
        .style.display =
        "none";


    document
        .getElementById("resultado")
        .classList
        .remove("oculto");


    document
        .getElementById("puntosFinal")
        .textContent =
        puntos;


    document
        .getElementById("correctosFinal")
        .textContent =
        `${correctos}/10`;


    let mensaje;


    if (correctos === 10) {

        mensaje =
            "🏆 ¡Excelente! Conoces muy bien los Diez Mandamientos.";

    }
    else if (correctos >= 7) {

        mensaje =
            "🌟 ¡Muy bien! Sigue practicando.";

    }
    else if (correctos >= 5) {

        mensaje =
            "👍 ¡Bien! Ya estás aprendiendo.";

    }
    else {

        mensaje =
            "💪 ¡No te rindas! Vuelve a intentarlo.";

    }


    document
        .getElementById("mensajeFinal")
        .textContent =
        mensaje;

}


// ==========================================
// REINICIAR
// ==========================================

function reiniciarJuego() {

    document
        .getElementById("listaMandamientos")
        .style.display =
        "flex";


    document
        .querySelector(".controles")
        .style.display =
        "flex";


    iniciarJuego();

}


// ==========================================
// VOLVER AL MENÚ
// ==========================================

function volverMenu() {

    window.location.href =
        "../index.html";

}


// ==========================================
// INICIAR
// ==========================================

iniciarJuego();