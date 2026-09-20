// ==========================================
// PREGUNTAS DE LA BIBLIA
// ==========================================

const preguntas = [

    {
        pregunta: "¿Quién construyó el arca por mandato de Dios?",
        opciones: [
            "Moisés",
            "Noé",
            "Abraham",
            "David"
        ],
        correcta: "Noé"
    },

    {
        pregunta: "¿Cuál es el primer libro de la Biblia?",
        opciones: [
            "Éxodo",
            "Salmos",
            "Génesis",
            "Mateo"
        ],
        correcta: "Génesis"
    },

    {
        pregunta: "¿Quién recibió los Diez Mandamientos?",
        opciones: [
            "Pedro",
            "Moisés",
            "Pablo",
            "Juan"
        ],
        correcta: "Moisés"
    },

    {
        pregunta: "¿Quién fue la madre de Jesús?",
        opciones: [
            "Marta",
            "María",
            "Isabel",
            "Ana"
        ],
        correcta: "María"
    },

    {
        pregunta: "¿En qué ciudad nació Jesús?",
        opciones: [
            "Nazaret",
            "Jerusalén",
            "Belén",
            "Roma"
        ],
        correcta: "Belén"
    },

    {
        pregunta: "¿Quién bautizó a Jesús?",
        opciones: [
            "Pedro",
            "Juan el Bautista",
            "Pablo",
            "Santiago"
        ],
        correcta: "Juan el Bautista"
    },

    {
        pregunta: "¿Cuántos Evangelios hay en el Nuevo Testamento?",
        opciones: [
            "2",
            "3",
            "4",
            "7"
        ],
        correcta: "4"
    },

    {
        pregunta: "¿Cuál es el último libro de la Biblia?",
        opciones: [
            "Apocalipsis",
            "Génesis",
            "Romanos",
            "Hechos"
        ],
        correcta: "Apocalipsis"
    },

    {
        pregunta: "¿Quién negó a Jesús tres veces?",
        opciones: [
            "Pedro",
            "Juan",
            "Tomás",
            "Mateo"
        ],
        correcta: "Pedro"
    },

    {
        pregunta: "¿Quién traicionó a Jesús?",
        opciones: [
            "Pedro",
            "Judas Iscariote",
            "Pablo",
            "Andrés"
        ],
        correcta: "Judas Iscariote"
    },

    {
        pregunta: "¿Cuántos días estuvo Jesús en el desierto cuando fue tentado?",
        opciones: [
            "7",
            "12",
            "30",
            "40"
        ],
        correcta: "40"
    },

    {
        pregunta: "¿Quién fue tragado por un gran pez?",
        opciones: [
            "Jonás",
            "Moisés",
            "Elías",
            "David"
        ],
        correcta: "Jonás"
    }

];


// ==========================================
// VARIABLES DEL JUEGO
// ==========================================

let preguntasJuego = [];

let preguntaActual = 0;

let puntos = 0;

let vidas = 3;

let racha = 0;

let correctas = 0;

let incorrectas = 0;

let tiempo = 15;

let temporizador;

const TOTAL_PREGUNTAS = 10;


// ==========================================
// VARIABLE PARA EVITAR GUARDAR DOS VECES
// ==========================================

let progresoGuardado = false;


// ==========================================
// MEZCLAR PREGUNTAS
// ==========================================

function mezclar(array) {

    return [...array].sort(
        () => Math.random() - 0.5
    );

}


// ==========================================
// INICIAR JUEGO
// ==========================================

function iniciarJuego() {

    preguntasJuego =
        mezclar(preguntas)
        .slice(0, TOTAL_PREGUNTAS);

    preguntaActual = 0;

    puntos = 0;

    vidas = 3;

    racha = 0;

    correctas = 0;

    incorrectas = 0;

    tiempo = 15;

    progresoGuardado = false;

    actualizarMarcadores();

    document
        .getElementById("resultado")
        .classList
        .add("oculto");

    document
        .getElementById("juego")
        .classList
        .remove("oculto");

    mostrarPregunta();

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    detenerTemporizador();

    tiempo = 15;

    document
        .getElementById("tiempo")
        .textContent = tiempo;


    if (
        preguntaActual >=
        preguntasJuego.length
    ) {

        finalizarJuego();

        return;

    }


    const pregunta =
        preguntasJuego[preguntaActual];


    document
        .getElementById("pregunta")
        .textContent =
        pregunta.pregunta;


    document
        .getElementById("numeroPregunta")
        .textContent =
        `Pregunta ${preguntaActual + 1}`;


    document
        .getElementById("totalPreguntas")
        .textContent =
        `de ${TOTAL_PREGUNTAS}`;


    const porcentaje =
        ((preguntaActual + 1) /
        TOTAL_PREGUNTAS) * 100;


    document
        .getElementById("barraProgreso")
        .style.width =
        porcentaje + "%";


    const contenedor =
        document.getElementById("opciones");


    contenedor.innerHTML = "";


    const opciones =
        mezclar(pregunta.opciones);


    opciones.forEach(opcion => {

        const boton =
            document.createElement("button");


        boton.className =
            "opcion";


        boton.textContent =
            opcion;


        boton.onclick = () => {

            responder(
                boton,
                opcion,
                pregunta.correcta
            );

        };


        contenedor.appendChild(boton);

    });


    document
        .getElementById("mensaje")
        .textContent = "";


    iniciarTemporizador();

}


// ==========================================
// RESPONDER
// ==========================================

function responder(
    boton,
    respuesta,
    correcta
) {

    detenerTemporizador();


    const botones =
        document.querySelectorAll(".opcion");


    botones.forEach(b => {

        b.disabled = true;

    });


    if (respuesta === correcta) {

        boton.classList.add("correcta");

        correctas++;

        racha++;


        let puntosGanados = 100;


        // BONUS POR RACHA

        if (racha >= 3) {

            puntosGanados += 50;

        }


        puntos += puntosGanados;


        document
            .getElementById("mensaje")
            .textContent =
            `🎉 ¡Correcto! +${puntosGanados} puntos`;


    } else {

        boton.classList.add("incorrecta");

        racha = 0;

        incorrectas++;

        vidas--;


        botones.forEach(b => {

            if (
                b.textContent === correcta
            ) {

                b.classList.add("correcta");

            }

        });


        document
            .getElementById("mensaje")
            .textContent =
            `😅 ¡Casi! La respuesta era: ${correcta}`;

    }


    actualizarMarcadores();


    setTimeout(() => {

        if (vidas <= 0) {

            finalizarJuego();

        } else {

            preguntaActual++;

            mostrarPregunta();

        }

    }, 1800);

}


// ==========================================
// TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    temporizador =
        setInterval(() => {

            tiempo--;

            document
                .getElementById("tiempo")
                .textContent =
                tiempo;


            if (tiempo <= 0) {

                detenerTemporizador();

                tiempoAgotado();

            }

        }, 1000);

}


// ==========================================
// TIEMPO AGOTADO
// ==========================================

function tiempoAgotado() {

    const pregunta =
        preguntasJuego[preguntaActual];


    const botones =
        document.querySelectorAll(".opcion");


    botones.forEach(b => {

        b.disabled = true;


        if (
            b.textContent ===
            pregunta.correcta
        ) {

            b.classList.add("correcta");

        }

    });


    vidas--;

    racha = 0;

    incorrectas++;


    document
        .getElementById("mensaje")
        .textContent =
        `⏰ ¡Se acabó el tiempo!`;


    actualizarMarcadores();


    setTimeout(() => {

        if (vidas <= 0) {

            finalizarJuego();

        } else {

            preguntaActual++;

            mostrarPregunta();

        }

    }, 1800);

}


// ==========================================
// DETENER TEMPORIZADOR
// ==========================================

function detenerTemporizador() {

    clearInterval(temporizador);

}


// ==========================================
// ACTUALIZAR MARCADORES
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
        .getElementById("racha")
        .textContent =
        racha;

}


// ==========================================
// GUARDAR PROGRESO GLOBAL
// ==========================================

function guardarProgresoGlobal() {

    // Evitamos guardar dos veces la misma partida

    if (progresoGuardado) {
        return;
    }

    progresoGuardado = true;


    // --------------------------------------
    // COMPROBAR QUE PROGRESO.JS EXISTE
    // --------------------------------------

    if (typeof obtenerProgreso !== "function") {

        console.error(
            "No se encontró progreso.js. " +
            "Verifica que esté conectado en biblia.html."
        );

        return;
    }


    // --------------------------------------
    // AGREGAR LOS PUNTOS DE ESTA PARTIDA
    // --------------------------------------

    agregarPuntos(puntos);


    // --------------------------------------
    // REGISTRAR RESPUESTAS
    // --------------------------------------

    for (let i = 0; i < correctas; i++) {

        registrarCorrecta();

    }


    for (let i = 0; i < incorrectas; i++) {

        registrarIncorrecta();

    }


    // --------------------------------------
    // GUARDAR MEJOR RACHA
    // --------------------------------------

    const progreso = obtenerProgreso();

    if (racha > progreso.mejorRacha) {

        progreso.mejorRacha = racha;

    }


    // --------------------------------------
    // REGISTRAR JUEGO COMPLETADO
    // --------------------------------------

    registrarJuegoCompletado("biblia");


    // --------------------------------------
    // GUARDAR PROGRESO FINAL
    // --------------------------------------

    guardarProgreso(progreso);


    console.log(
        "✅ Progreso de Biblia guardado:",
        progreso
    );

}


// ==========================================
// FINALIZAR JUEGO
// ==========================================

function finalizarJuego() {

    detenerTemporizador();


    // GUARDAR ANTES DE MOSTRAR RESULTADO

    guardarProgresoGlobal();


    document
        .getElementById("juego")
        .classList
        .add("oculto");


    document
        .getElementById("resultado")
        .classList
        .remove("oculto");


    document
        .getElementById("puntosFinal")
        .textContent =
        puntos;


    document
        .getElementById("correctasFinal")
        .textContent =
        correctas;


    document
        .getElementById("incorrectasFinal")
        .textContent =
        incorrectas;


    let mensaje;


    if (puntos >= 900) {

        mensaje =
            "🏆 ¡EXCELENTE! Eres un verdadero campeón de la Biblia.";

    }
    else if (puntos >= 700) {

        mensaje =
            "🌟 ¡MUY BIEN! Conoces bastante de la Biblia.";

    }
    else if (puntos >= 500) {

        mensaje =
            "👍 ¡BIEN HECHO! Sigue aprendiendo.";

    }
    else {

        mensaje =
            "💪 ¡No te rindas! Aprende y vuelve a intentarlo.";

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