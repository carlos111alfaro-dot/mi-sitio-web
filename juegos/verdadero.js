// ==========================================
// JUEGO VERDADERO O FALSO
// ==========================================


// ==========================================
// BANCO DE PREGUNTAS
// ==========================================

const preguntas = [

    // BIBLIA

    {
        categoria: "📖 Biblia",
        pregunta: "La Biblia tiene como primer libro el Génesis.",
        respuesta: true
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Noé construyó un arca por mandato de Dios.",
        respuesta: true
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Moisés recibió los Diez Mandamientos de Jesús.",
        respuesta: false
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Jesús nació en Belén.",
        respuesta: true
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Pedro negó conocer a Jesús tres veces.",
        respuesta: true
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Judas Iscariote fue quien bautizó a Jesús.",
        respuesta: false
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Jesús pasó cuarenta días en el desierto.",
        respuesta: true
    },

    {
        categoria: "📖 Biblia",
        pregunta: "Jonás fue tragado por un gran pez.",
        respuesta: true
    },


    // MANDAMIENTOS

    {
        categoria: "📜 Mandamientos",
        pregunta: "El primer mandamiento nos enseña a amar a Dios sobre todas las cosas.",
        respuesta: true
    },

    {
        categoria: "📜 Mandamientos",
        pregunta: "El quinto mandamiento dice: 'No matarás'.",
        respuesta: true
    },

    {
        categoria: "📜 Mandamientos",
        pregunta: "El séptimo mandamiento dice: 'No robarás'.",
        respuesta: true
    },

    {
        categoria: "📜 Mandamientos",
        pregunta: "El cuarto mandamiento dice: 'No matarás'.",
        respuesta: false
    },

    {
        categoria: "📜 Mandamientos",
        pregunta: "Honrar a padre y madre corresponde al cuarto mandamiento.",
        respuesta: true
    },


    // SACRAMENTOS

    {
        categoria: "⛪ Sacramentos",
        pregunta: "La Iglesia Católica reconoce siete sacramentos.",
        respuesta: true
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "El Bautismo es uno de los siete sacramentos.",
        respuesta: true
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "La Confirmación es un sacramento de iniciación cristiana.",
        respuesta: true
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "La Eucaristía no es un sacramento.",
        respuesta: false
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "El Matrimonio es uno de los siete sacramentos.",
        respuesta: true
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "La Reconciliación también se conoce como Confesión.",
        respuesta: true
    },


    // ESPÍRITU SANTO

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "La Sabiduría es uno de los siete dones del Espíritu Santo.",
        respuesta: true
    },

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "La Fortaleza es uno de los siete dones del Espíritu Santo.",
        respuesta: true
    },

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "La Paciencia es uno de los siete dones del Espíritu Santo.",
        respuesta: false
    },

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "El Espíritu Santo es la tercera Persona de la Santísima Trinidad.",
        respuesta: true
    },

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "Pentecostés está relacionado con la venida del Espíritu Santo sobre los apóstoles.",
        respuesta: true
    },


    // VIRTUDES

    {
        categoria: "💙 Virtudes",
        pregunta: "Fe, Esperanza y Caridad son virtudes teologales.",
        respuesta: true
    },

    {
        categoria: "💙 Virtudes",
        pregunta: "Prudencia, Justicia, Fortaleza y Templanza son virtudes cardinales.",
        respuesta: true
    },

    {
        categoria: "💙 Virtudes",
        pregunta: "La Soberbia es una virtud teologal.",
        respuesta: false
    },

    {
        categoria: "💙 Virtudes",
        pregunta: "La Caridad es una virtud teologal.",
        respuesta: true
    },

    {
        categoria: "💙 Virtudes",
        pregunta: "La Avaricia es una de las virtudes cardinales.",
        respuesta: false
    },


    // PECADOS CAPITALES

    {
        categoria: "🔴 Pecados Capitales",
        pregunta: "La Soberbia es uno de los siete pecados capitales.",
        respuesta: true
    },

    {
        categoria: "🔴 Pecados Capitales",
        pregunta: "La Gula es uno de los siete pecados capitales.",
        respuesta: true
    },

    {
        categoria: "🔴 Pecados Capitales",
        pregunta: "La Envidia es uno de los siete pecados capitales.",
        respuesta: true
    },

    {
        categoria: "🔴 Pecados Capitales",
        pregunta: "La Honestidad es un pecado capital.",
        respuesta: false
    },


    // OBRAS DE MISERICORDIA

    {
        categoria: "❤️ Misericordia",
        pregunta: "Dar de comer al hambriento es una obra de misericordia corporal.",
        respuesta: true
    },

    {
        categoria: "❤️ Misericordia",
        pregunta: "Dar de beber al sediento es una obra de misericordia corporal.",
        respuesta: true
    },

    {
        categoria: "❤️ Misericordia",
        pregunta: "Enseñar al que no sabe es una obra de misericordia espiritual.",
        respuesta: true
    },

    {
        categoria: "❤️ Misericordia",
        pregunta: "Perdonar las ofensas es una obra de misericordia corporal.",
        respuesta: false
    },

    {
        categoria: "❤️ Misericordia",
        pregunta: "Visitar a los enfermos es una obra de misericordia corporal.",
        respuesta: true
    },


    // ORACIONES

    {
        categoria: "🙏 Oraciones",
        pregunta: "El Padre Nuestro fue enseñado por Jesús.",
        respuesta: true
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "El Ave María es una oración dedicada a la Virgen María.",
        respuesta: true
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "El Credo expresa la fe cristiana.",
        respuesta: true
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "El Gloria es una oración dirigida a la Santísima Trinidad.",
        respuesta: true
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "La Salve es una oración dedicada a San Pedro.",
        respuesta: false
    }

];


// ==========================================
// VARIABLES
// ==========================================

let preguntasJuego = [];

let preguntaActual = 0;

let puntos = 0;

let vidas = 3;

let racha = 0;

let mejorRacha = 0;

let correctas = 0;

let nivel = 1;

let tiempo = 10;

let temporizador;

let respondiendo = false;


// ==========================================
// INICIAR CUANDO CARGA
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    iniciarJuego();

});


// ==========================================
// MEZCLAR
// ==========================================

function mezclar(array) {

    return array.sort(() => Math.random() - 0.5);

}


// ==========================================
// INICIAR JUEGO
// ==========================================

function iniciarJuego() {

    clearInterval(temporizador);

    preguntasJuego =
        mezclar([...preguntas]).slice(0, 15);

    preguntaActual = 0;

    puntos = 0;

    vidas = 3;

    racha = 0;

    mejorRacha = 0;

    correctas = 0;

    nivel = 1;

    tiempo = 10;

    respondiendo = false;


    document
        .getElementById("resultado")
        .classList
        .add("oculto");


    document
        .getElementById("zonaJuego")
        .classList
        .remove("oculto");


    actualizarEstadisticas();

    mostrarPregunta();

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    if (preguntaActual >= preguntasJuego.length) {

        finalizarJuego();

        return;

    }


    const pregunta =
        preguntasJuego[preguntaActual];


    respondiendo = false;


    document
        .getElementById("numeroPregunta")
        .textContent =
        `Pregunta ${preguntaActual + 1}`;


    document
        .getElementById("totalPreguntas")
        .textContent =
        `/ ${preguntasJuego.length}`;


    document
        .getElementById("categoria")
        .textContent =
        pregunta.categoria;


    document
        .getElementById("pregunta")
        .textContent =
        pregunta.pregunta;


    document
        .getElementById("mensaje")
        .textContent = "";


    document
        .getElementById("mensaje")
        .className =
        "mensaje";


    document
        .getElementById("barraProgreso")
        .style
        .width =
        ((preguntaActual /
            preguntasJuego.length) * 100) + "%";


    document
        .getElementById("btnVerdadero")
        .classList
        .remove(
            "correcta",
            "incorrecta",
            "deshabilitado"
        );


    document
        .getElementById("btnFalso")
        .classList
        .remove(
            "correcta",
            "incorrecta",
            "deshabilitado"
        );


    tiempo = 10;

    iniciarTemporizador();

}


// ==========================================
// TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    clearInterval(temporizador);

    actualizarTiempo();


    temporizador = setInterval(() => {

        tiempo--;

        actualizarTiempo();


        if (tiempo <= 0) {

            clearInterval(temporizador);

            tiempoAgotado();

        }

    }, 1000);

}


// ==========================================
// ACTUALIZAR TIEMPO
// ==========================================

function actualizarTiempo() {

    document
        .getElementById("tiempo")
        .textContent =
        tiempo;


    document
        .getElementById("barraTiempo")
        .style
        .width =
        (tiempo * 10) + "%";

}


// ==========================================
// RESPONDER
// ==========================================

function responder(respuestaJugador) {

    if (respondiendo) {

        return;

    }


    respondiendo = true;

    clearInterval(temporizador);


    const pregunta =
        preguntasJuego[preguntaActual];


    const correcto =
        respuestaJugador === pregunta.respuesta;


    const botonCorrecto =
        pregunta.respuesta
            ? document.getElementById("btnVerdadero")
            : document.getElementById("btnFalso");


    const botonJugador =
        respuestaJugador
            ? document.getElementById("btnVerdadero")
            : document.getElementById("btnFalso");


    document
        .getElementById("btnVerdadero")
        .classList
        .add("deshabilitado");


    document
        .getElementById("btnFalso")
        .classList
        .add("deshabilitado");


    if (correcto) {

        botonJugador.classList.add("correcta");


        correctas++;

        racha++;


        if (racha > mejorRacha) {

            mejorRacha = racha;

        }


        let puntosGanados =
            100 + (tiempo * 10);


        if (racha >= 3) {

            puntosGanados += 50;

        }


        puntos += puntosGanados;


        // SUBIR NIVEL

        nivel =
            Math.floor(correctas / 5) + 1;


        document
            .getElementById("mensaje")
            .textContent =
            `🎉 ¡Correcto! +${puntosGanados} puntos`;


        document
            .getElementById("mensaje")
            .className =
            "mensaje correcto";


    } else {

        botonJugador.classList.add("incorrecta");

        botonCorrecto.classList.add("correcta");


        vidas--;

        racha = 0;


        document
            .getElementById("mensaje")
            .textContent =
            `❌ Incorrecto. La respuesta era ${
                pregunta.respuesta
                ? "VERDADERO"
                : "FALSO"
            }`;


        document
            .getElementById("mensaje")
            .className =
            "mensaje error";

    }


    actualizarEstadisticas();


    setTimeout(() => {

        if (vidas <= 0) {

            finalizarJuego();

            return;

        }


        preguntaActual++;

        mostrarPregunta();

    }, 1200);

}


// ==========================================
// TIEMPO AGOTADO
// ==========================================

function tiempoAgotado() {

    if (respondiendo) {

        return;

    }


    respondiendo = true;

    vidas--;

    racha = 0;


    const pregunta =
        preguntasJuego[preguntaActual];


    const botonCorrecto =
        pregunta.respuesta
            ? document.getElementById("btnVerdadero")
            : document.getElementById("btnFalso");


    botonCorrecto.classList.add("correcta");


    document
        .getElementById("btnVerdadero")
        .classList
        .add("deshabilitado");


    document
        .getElementById("btnFalso")
        .classList
        .add("deshabilitado");


    document
        .getElementById("mensaje")
        .textContent =
        `⏰ ¡Se acabó el tiempo! Era ${
            pregunta.respuesta
            ? "VERDADERO"
            : "FALSO"
        }`;


    document
        .getElementById("mensaje")
        .className =
        "mensaje error";


    actualizarEstadisticas();


    setTimeout(() => {

        if (vidas <= 0) {

            finalizarJuego();

            return;

        }


        preguntaActual++;

        mostrarPregunta();

    }, 1300);

}


// ==========================================
// ACTUALIZAR ESTADÍSTICAS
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
        .getElementById("racha")
        .textContent =
        racha;


    document
        .getElementById("nivel")
        .textContent =
        nivel;

}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarJuego() {

    clearInterval(temporizador);

    document
        .getElementById("zonaJuego")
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
        correctas +
        " / " +
        preguntasJuego.length;


    document
        .getElementById("rachaFinal")
        .textContent =
        mejorRacha;


    let mensaje;


    if (correctas === preguntasJuego.length) {

        mensaje =
            "🌟 ¡Perfecto! Respondiste todas correctamente.";

    } else if (correctas >= 12) {

        mensaje =
            "🏆 ¡Excelente trabajo! Tienes muy buenos conocimientos de catequesis.";

    } else if (correctas >= 9) {

        mensaje =
            "👏 ¡Muy bien! Sigue aprendiendo y podrás conseguir aún más puntos.";

    } else if (correctas >= 6) {

        mensaje =
            "😊 ¡Buen esfuerzo! Repasa algunos temas y vuelve a intentarlo.";

    } else {

        mensaje =
            "🙏 No te preocupes. Sigue aprendiendo y vuelve a intentarlo.";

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