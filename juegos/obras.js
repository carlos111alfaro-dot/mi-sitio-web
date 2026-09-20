// ==========================================
// JUEGO 7: OBRAS DE MISERICORDIA
// ==========================================


const preguntas = [

    // ======================================
    // OBRAS CORPORALES
    // ======================================

    {
        tipo: "corporal",
        pregunta:
            "Una familia no tiene suficiente comida para hoy. ¿Qué obra de misericordia puedes realizar?",

        respuesta:
            "Dar de comer al hambriento",

        opciones: [
            "Dar de comer al hambriento",
            "Visitar al enfermo",
            "Enseñar al que no sabe",
            "Perdonar las ofensas"
        ]
    },


    {
        tipo: "corporal",
        pregunta:
            "Una persona tiene mucha sed y necesita agua. ¿Qué obra corresponde?",

        respuesta:
            "Dar de beber al sediento",

        opciones: [
            "Dar de beber al sediento",
            "Dar buen consejo",
            "Consolar al triste",
            "Sufrir con paciencia"
        ]
    },


    {
        tipo: "corporal",
        pregunta:
            "Una persona enferma necesita compañía y ayuda. ¿Qué puedes hacer?",

        respuesta:
            "Visitar al enfermo",

        opciones: [
            "Visitar al enfermo",
            "Dar de comer al hambriento",
            "Enseñar al que no sabe",
            "Rogar por los vivos"
        ]
    },


    {
        tipo: "corporal",
        pregunta:
            "Una persona necesita ropa porque no tiene suficiente para vestirse. ¿Qué obra corresponde?",

        respuesta:
            "Vestir al desnudo",

        opciones: [
            "Vestir al desnudo",
            "Perdonar las ofensas",
            "Dar buen consejo",
            "Visitar al enfermo"
        ]
    },


    {
        tipo: "corporal",
        pregunta:
            "Una persona que está de viaje necesita un lugar donde alojarse. ¿Qué obra corresponde?",

        respuesta:
            "Dar posada al peregrino",

        opciones: [
            "Dar posada al peregrino",
            "Consolar al triste",
            "Enseñar al que no sabe",
            "Corregir al que se equivoca"
        ]
    },


    {
        tipo: "corporal",
        pregunta:
            "Una persona falleció y sus familiares necesitan acompañamiento y respeto. ¿Qué obra corresponde?",

        respuesta:
            "Enterrar a los muertos",

        opciones: [
            "Enterrar a los muertos",
            "Dar de beber al sediento",
            "Dar buen consejo",
            "Sufrir con paciencia"
        ]
    },


    {
        tipo: "corporal",
        pregunta:
            "Una persona está pasando por una gran necesidad económica y necesita ayuda. ¿Qué obra puedes realizar?",

        respuesta:
            "Dar de comer al hambriento",

        opciones: [
            "Dar de comer al hambriento",
            "Corregir al que se equivoca",
            "Enseñar al que no sabe",
            "Rogar por los difuntos"
        ]
    },


    // ======================================
    // OBRAS ESPIRITUALES
    // ======================================

    {
        tipo: "espiritual",
        pregunta:
            "Un compañero no sabe cómo resolver un problema y necesita orientación. ¿Qué obra corresponde?",

        respuesta:
            "Dar buen consejo al que lo necesita",

        opciones: [
            "Dar buen consejo al que lo necesita",
            "Dar de comer al hambriento",
            "Vestir al desnudo",
            "Enterrar a los muertos"
        ]
    },


    {
        tipo: "espiritual",
        pregunta:
            "Un compañero está triste por un problema familiar. ¿Qué obra puedes practicar?",

        respuesta:
            "Consolar al triste",

        opciones: [
            "Consolar al triste",
            "Dar posada al peregrino",
            "Dar de beber al sediento",
            "Visitar al enfermo"
        ]
    },


    {
        tipo: "espiritual",
        pregunta:
            "Un estudiante no comprende una materia y tú puedes ayudarle a aprender. ¿Qué obra corresponde?",

        respuesta:
            "Enseñar al que no sabe",

        opciones: [
            "Enseñar al que no sabe",
            "Dar de beber al sediento",
            "Vestir al desnudo",
            "Enterrar a los muertos"
        ]
    },


    {
        tipo: "espiritual",
        pregunta:
            "Alguien cometió un error y necesita que le ayudes a reconocerlo y mejorar. ¿Qué obra corresponde?",

        respuesta:
            "Corregir al que se equivoca",

        opciones: [
            "Corregir al que se equivoca",
            "Dar posada al peregrino",
            "Dar de comer al hambriento",
            "Visitar al enfermo"
        ]
    },


    {
        tipo: "espiritual",
        pregunta:
            "Una persona te hizo algo que te lastimó y decides perdonarla. ¿Qué obra practicas?",

        respuesta:
            "Perdonar las ofensas",

        opciones: [
            "Perdonar las ofensas",
            "Vestir al desnudo",
            "Dar de beber al sediento",
            "Enseñar al que no sabe"
        ]
    },


    {
        tipo: "espiritual",
        pregunta:
            "Una situación difícil está tardando mucho en solucionarse. Decides mantener la paciencia y no responder con violencia. ¿Qué obra corresponde?",

        respuesta:
            "Sufrir con paciencia los defectos del prójimo",

        opciones: [
            "Sufrir con paciencia los defectos del prójimo",
            "Dar de comer al hambriento",
            "Visitar al enfermo",
            "Enterrar a los muertos"
        ]
    },


    {
        tipo: "espiritual",
        pregunta:
            "Quieres pedir a Dios por las personas que viven y por quienes han fallecido. ¿Qué obra corresponde?",

        respuesta:
            "Rogar a Dios por los vivos y los difuntos",

        opciones: [
            "Rogar a Dios por los vivos y los difuntos",
            "Vestir al desnudo",
            "Dar posada al peregrino",
            "Dar de beber al sediento"
        ]
    }

];


// ==========================================
// VARIABLES
// ==========================================

let preguntasJuego = [];

let preguntaActual = 0;

let puntos = 0;

let vidas = 3;

let combo = 0;

let mejorCombo = 0;

let aciertos = 0;

let tiempo = 120;

let bloqueado = false;

let juegoTerminado = false;

let intervalo;


// ==========================================
// INICIAR
// ==========================================

function iniciarJuego() {

    preguntasJuego = [...preguntas];

    mezclar(preguntasJuego);


    preguntaActual = 0;

    puntos = 0;

    vidas = 3;

    combo = 0;

    mejorCombo = 0;

    aciertos = 0;

    tiempo = 120;

    bloqueado = false;

    juegoTerminado = false;


    document
        .getElementById("resultado")
        .classList
        .add("oculto");


    actualizarEstadisticas();

    mostrarPregunta();

    iniciarTemporizador();

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    if (preguntaActual >= preguntasJuego.length) {

        finalizarJuego(
            "🎉 ¡Excelente! Completaste todas las Obras de Misericordia."
        );

        return;
    }


    bloqueado = false;


    const pregunta =
        preguntasJuego[preguntaActual];


    document
        .getElementById("pregunta")
        .textContent =
        pregunta.pregunta;


    document
        .getElementById("numeroPregunta")
        .textContent =
        preguntaActual + 1;


    document
        .getElementById("totalPreguntas")
        .textContent =
        preguntasJuego.length;


    // ======================================
    // TIPO
    // ======================================

    const tipo =
        document.getElementById(
            "tipoObra"
        );


    if (pregunta.tipo === "corporal") {

        tipo.textContent =
            "💪 Obra de Misericordia Corporal";

    } else {

        tipo.textContent =
            "❤️ Obra de Misericordia Espiritual";

    }


    // ======================================
    // PROGRESO
    // ======================================

    const porcentaje =
        (preguntaActual /
            preguntasJuego.length) *
        100;


    document
        .getElementById(
            "barraProgreso"
        )
        .style.width =
        porcentaje + "%";


    // ======================================
    // RESPUESTAS
    // ======================================

    const contenedor =
        document.getElementById(
            "respuestas"
        );


    contenedor.innerHTML = "";


    let opciones =
        [...pregunta.opciones];


    mezclar(opciones);


    opciones.forEach(opcion => {

        const boton =
            document.createElement(
                "button"
            );


        boton.className =
            "respuesta";


        boton.textContent =
            opcion;


        boton.onclick = function() {

            responder(
                boton,
                opcion,
                pregunta.respuesta
            );

        };


        contenedor.appendChild(
            boton
        );

    });


    document
        .getElementById("mensaje")
        .textContent =
        "🤔 Piensa bien antes de responder.";

}


// ==========================================
// RESPONDER
// ==========================================

function responder(
    boton,
    respuestaJugador,
    respuestaCorrecta
) {

    if (
        bloqueado ||
        juegoTerminado
    ) {
        return;
    }


    bloqueado = true;


    const botones =
        document.querySelectorAll(
            ".respuesta"
        );


    // ======================================
    // CORRECTA
    // ======================================

    if (
        respuestaJugador ===
        respuestaCorrecta
    ) {

        boton.classList.add(
            "correcta"
        );


        aciertos++;

        combo++;


        if (combo > mejorCombo) {

            mejorCombo = combo;

        }


        let puntosGanados = 100;


        if (combo >= 3) {

            puntosGanados += 50;

        }


        puntos += puntosGanados;


        document
            .getElementById("mensaje")
            .textContent =
            `✅ ¡Muy bien! +${puntosGanados} puntos 🔥 Combo x${combo}`;


        actualizarEstadisticas();


        setTimeout(() => {

            preguntaActual++;

            mostrarPregunta();

        }, 900);

    }


    // ======================================
    // INCORRECTA
    // ======================================

    else {

        boton.classList.add(
            "incorrecta"
        );


        vidas--;

        combo = 0;


        // Mostrar respuesta correcta

        botones.forEach(botonRespuesta => {

            if (
                botonRespuesta.textContent ===
                respuestaCorrecta
            ) {

                botonRespuesta.classList.add(
                    "correcta"
                );

            }

            botonRespuesta.disabled = true;

        });


        document
            .getElementById("mensaje")
            .textContent =
            `❌ Incorrecto. La respuesta era: "${respuestaCorrecta}"`;


        actualizarEstadisticas();


        if (vidas <= 0) {

            setTimeout(() => {

                finalizarJuego(
                    "😢 Te has quedado sin vidas. ¡Repasa las Obras de Misericordia y vuelve a intentarlo!"
                );

            }, 1000);

            return;
        }


        setTimeout(() => {

            preguntaActual++;

            mostrarPregunta();

        }, 1200);

    }

}


// ==========================================
// MEZCLAR
// ==========================================

function mezclar(array) {

    for (
        let i = array.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() *
                (i + 1)
            );


        [
            array[i],
            array[j]
        ] =
        [
            array[j],
            array[i]
        ];

    }

}


// ==========================================
// TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    clearInterval(intervalo);


    intervalo =
        setInterval(() => {


            if (juegoTerminado) {

                clearInterval(
                    intervalo
                );

                return;

            }


            tiempo--;


            actualizarEstadisticas();


            if (tiempo <= 0) {

                clearInterval(
                    intervalo
                );


                finalizarJuego(
                    "⏰ Se terminó el tiempo. ¡Vuelve a intentarlo!"
                );

            }

        }, 1000);

}


// ==========================================
// ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    document
        .getElementById("puntos")
        .textContent =
        puntos;


    document
        .getElementById("vidas")
        .textContent =
        vidas;


    document
        .getElementById("combo")
        .textContent =
        combo;


    document
        .getElementById("tiempo")
        .textContent =
        tiempo;

}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarJuego(mensaje) {

    if (juegoTerminado) {
        return;
    }


    juegoTerminado = true;

    bloqueado = true;


    clearInterval(intervalo);


    document
        .getElementById(
            "barraProgreso"
        )
        .style.width =
        "100%";


    document
        .getElementById(
            "puntosFinal"
        )
        .textContent =
        puntos;


    document
        .getElementById(
            "aciertosFinal"
        )
        .textContent =
        aciertos +
        " / " +
        preguntasJuego.length;


    document
        .getElementById(
            "comboFinal"
        )
        .textContent =
        mejorCombo;


    document
        .getElementById(
            "mensajeFinal"
        )
        .textContent =
        mensaje;


    document
        .getElementById(
            "resultado"
        )
        .classList
        .remove("oculto");

}


// ==========================================
// REINICIAR
// ==========================================

function reiniciarJuego() {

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
// INICIAR JUEGO
// ==========================================

iniciarJuego();