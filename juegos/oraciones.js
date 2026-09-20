// ==========================================
// RETO DE ORACIONES
// ==========================================


// PREGUNTAS DEL JUEGO

const preguntas = [

    {
        tipo: "Opción múltiple",
        pregunta: "¿Con qué palabras comienza el Padre Nuestro?",
        respuestas: [
            "Padre nuestro que estás en el cielo",
            "Dios mío, ven en mi ayuda",
            "Ave María, llena eres de gracia",
            "Gloria al Padre, al Hijo y al Espíritu Santo"
        ],
        correcta: "Padre nuestro que estás en el cielo"
    },

    {
        tipo: "Verdadero o Falso",
        pregunta: "El Ave María comienza diciendo: 'Dios te salve, María'.",
        respuestas: [
            "Verdadero",
            "Falso"
        ],
        correcta: "Verdadero"
    },

    {
        tipo: "Opción múltiple",
        pregunta: "¿A quién pedimos que nos perdone nuestras ofensas en el Padre Nuestro?",
        respuestas: [
            "A Dios",
            "A los apóstoles",
            "A los ángeles",
            "A los santos"
        ],
        correcta: "A Dios"
    },

    {
        tipo: "Completa la oración",
        pregunta: "Completa: 'Dios te salve, María, llena eres de ________.'",
        respuestas: [
            "gracia",
            "amor",
            "esperanza",
            "sabiduría"
        ],
        correcta: "gracia"
    },

    {
        tipo: "Verdadero o Falso",
        pregunta: "El Gloria es una oración dirigida a la Santísima Trinidad.",
        respuestas: [
            "Verdadero",
            "Falso"
        ],
        correcta: "Verdadero"
    },

    {
        tipo: "Opción múltiple",
        pregunta: "¿Cuál de estas oraciones contiene 'Creo en Dios, Padre todopoderoso'?",
        respuestas: [
            "El Credo",
            "El Ave María",
            "El Gloria",
            "La Salve"
        ],
        correcta: "El Credo"
    },

    {
        tipo: "Completa la oración",
        pregunta: "Completa: 'Hágase tu voluntad, así en la tierra como en el ________.'",
        respuestas: [
            "cielo",
            "mar",
            "mundo",
            "corazón"
        ],
        correcta: "cielo"
    },

    {
        tipo: "Verdadero o Falso",
        pregunta: "El Padre Nuestro es una oración que Jesús enseñó a sus discípulos.",
        respuestas: [
            "Verdadero",
            "Falso"
        ],
        correcta: "Verdadero"
    },

    {
        tipo: "Opción múltiple",
        pregunta: "¿Qué pedimos cuando decimos 'danos hoy nuestro pan de cada día'?",
        respuestas: [
            "Lo necesario para vivir",
            "Dinero para comprar cosas",
            "Una casa grande",
            "Ser famosos"
        ],
        correcta: "Lo necesario para vivir"
    },

    {
        tipo: "Completa la oración",
        pregunta: "Completa: 'Santa María, Madre de Dios, ruega por nosotros, ________.'",
        respuestas: [
            "pecadores",
            "santos",
            "apóstoles",
            "discípulos"
        ],
        correcta: "pecadores"
    },

    {
        tipo: "Verdadero o Falso",
        pregunta: "La Salve es una oración dedicada a la Virgen María.",
        respuestas: [
            "Verdadero",
            "Falso"
        ],
        correcta: "Verdadero"
    },

    {
        tipo: "Opción múltiple",
        pregunta: "¿Cuál es una de las partes principales del Credo?",
        respuestas: [
            "Creo en Dios Padre",
            "Dame dinero",
            "Quiero ser famoso",
            "Dame riquezas"
        ],
        correcta: "Creo en Dios Padre"
    },

    {
        tipo: "Completa la oración",
        pregunta: "Completa: 'Gloria al Padre, al Hijo y al ________ Santo.'",
        respuestas: [
            "Espíritu",
            "Pueblo",
            "Reino",
            "Amor"
        ],
        correcta: "Espíritu"
    },

    {
        tipo: "Verdadero o Falso",
        pregunta: "El Ave María pide a María que ruegue por nosotros.",
        respuestas: [
            "Verdadero",
            "Falso"
        ],
        correcta: "Verdadero"
    },

    {
        tipo: "Opción múltiple",
        pregunta: "¿Cuál de estas oraciones expresa nuestra profesión de fe?",
        respuestas: [
            "El Credo",
            "La Salve",
            "El Gloria",
            "El Ave María"
        ],
        correcta: "El Credo"
    },

    {
        tipo: "Completa la oración",
        pregunta: "Completa: 'Perdona nuestras ofensas, como también nosotros perdonamos a los que nos ________.'",
        respuestas: [
            "ofenden",
            "ayudan",
            "enseñan",
            "visitan"
        ],
        correcta: "ofenden"
    },

    {
        tipo: "Verdadero o Falso",
        pregunta: "En el Padre Nuestro pedimos ser librados del mal.",
        respuestas: [
            "Verdadero",
            "Falso"
        ],
        correcta: "Verdadero"
    },

    {
        tipo: "Opción múltiple",
        pregunta: "¿Cuál de estas oraciones termina con 'Amén'?",
        respuestas: [
            "El Padre Nuestro",
            "El Ave María",
            "El Gloria",
            "Todas las anteriores"
        ],
        correcta: "Todas las anteriores"
    }

];


// VARIABLES

let preguntasJuego = [];
let preguntaActual = 0;

let puntos = 0;
let vidas = 3;

let racha = 0;
let mejorRacha = 0;

let correctas = 0;

let tiempo = 120;
let temporizador;


// INICIAR

document.addEventListener("DOMContentLoaded", () => {

    iniciarJuego();

});


// MEZCLAR

function mezclar(array) {

    return array.sort(() => Math.random() - 0.5);

}


// INICIAR JUEGO

function iniciarJuego() {

    preguntasJuego = mezclar([...preguntas]).slice(0, 10);

    preguntaActual = 0;

    puntos = 0;
    vidas = 3;

    racha = 0;
    mejorRacha = 0;

    correctas = 0;

    tiempo = 120;

    actualizarEstadisticas();

    document.getElementById("resultado").classList.add("oculto");
    document.querySelector(".pregunta-container").classList.remove("oculto");

    iniciarTemporizador();

    mostrarPregunta();

}


// TEMPORIZADOR

function iniciarTemporizador() {

    clearInterval(temporizador);

    actualizarTiempo();

    temporizador = setInterval(() => {

        tiempo--;

        actualizarTiempo();

        if (tiempo <= 0) {

            clearInterval(temporizador);

            finalizarJuego();

        }

    }, 1000);

}


// ACTUALIZAR TIEMPO

function actualizarTiempo() {

    document.getElementById("tiempo").textContent = tiempo;

    const porcentaje = (tiempo / 120) * 100;

    document.getElementById("barraTiempo").style.width =
        porcentaje + "%";

}


// MOSTRAR PREGUNTA

function mostrarPregunta() {

    if (preguntaActual >= preguntasJuego.length) {

        finalizarJuego();

        return;

    }

    const pregunta = preguntasJuego[preguntaActual];

    document.getElementById("numeroPregunta").textContent =
        `Pregunta ${preguntaActual + 1}`;

    document.getElementById("totalPreguntas").textContent =
        `/ ${preguntasJuego.length}`;

    document.getElementById("tipoPregunta").textContent =
        "🙏 " + pregunta.tipo;

    document.getElementById("pregunta").textContent =
        pregunta.pregunta;

    const porcentaje =
        (preguntaActual / preguntasJuego.length) * 100;

    document.getElementById("barraProgreso").style.width =
        porcentaje + "%";

    const contenedor =
        document.getElementById("respuestas");

    contenedor.innerHTML = "";

    document.getElementById("mensaje").textContent = "";

    document.getElementById("mensaje").className = "mensaje";


    const respuestas = mezclar([...pregunta.respuestas]);


    respuestas.forEach(respuesta => {

        const boton = document.createElement("button");

        boton.className = "respuesta";

        boton.textContent = respuesta;

        boton.onclick = () => responder(boton, respuesta);

        contenedor.appendChild(boton);

    });

}


// RESPONDER

function responder(boton, respuesta) {

    const pregunta = preguntasJuego[preguntaActual];

    const botones =
        document.querySelectorAll(".respuesta");

    botones.forEach(b => {

        b.classList.add("deshabilitada");

    });


    if (respuesta === pregunta.correcta) {

        boton.classList.add("correcta");

        correctas++;

        racha++;

        if (racha > mejorRacha) {

            mejorRacha = racha;

        }


        let puntosGanados = 100;

        if (racha >= 3) {

            puntosGanados += 50;

        }

        puntos += puntosGanados;


        document.getElementById("mensaje").textContent =
            `🎉 ¡Correcto! +${puntosGanados} puntos`;

        document.getElementById("mensaje").className =
            "mensaje correcto";

    } else {

        boton.classList.add("incorrecta");

        racha = 0;

        perderVida();

        document.getElementById("mensaje").textContent =
            `❌ Incorrecto. La respuesta era: ${pregunta.correcta}`;

        document.getElementById("mensaje").className =
            "mensaje error";

    }


    actualizarEstadisticas();


    setTimeout(() => {

        preguntaActual++;

        if (vidas <= 0) {

            finalizarJuego();

        } else {

            mostrarPregunta();

        }

    }, 1300);

}


// PERDER VIDA

function perderVida() {

    vidas--;

    actualizarEstadisticas();

    if (vidas <= 0) {

        vidas = 0;

    }

}


// ACTUALIZAR ESTADÍSTICAS

function actualizarEstadisticas() {

    document.getElementById("puntos").textContent = puntos;

    document.getElementById("vidas").textContent = vidas;

    document.getElementById("racha").textContent = racha;

}


// FINALIZAR

function finalizarJuego() {

    clearInterval(temporizador);

    document.querySelector(".pregunta-container").classList.add("oculto");

    document.getElementById("resultado").classList.remove("oculto");

    document.getElementById("puntosFinal").textContent = puntos;

    document.getElementById("correctasFinal").textContent =
        correctas + " / " + preguntasJuego.length;

    document.getElementById("rachaFinal").textContent =
        mejorRacha;


    let mensaje = "";

    if (correctas === preguntasJuego.length) {

        mensaje =
            "🌟 ¡Excelente! Conoces muy bien las oraciones de nuestra fe.";

    } else if (correctas >= 8) {

        mensaje =
            "👏 ¡Muy buen trabajo! Sigue aprendiendo y practicando.";

    } else if (correctas >= 5) {

        mensaje =
            "😊 ¡Buen esfuerzo! Puedes volver a intentarlo para mejorar.";

    } else {

        mensaje =
            "🙏 Sigue practicando. Cada oración nos ayuda a acercarnos más a Dios.";

    }


    document.getElementById("mensajeFinal").textContent = mensaje;

}


// REINICIAR

function reiniciarJuego() {

    iniciarJuego();

}


// VOLVER AL MENÚ

function volverMenu() {

    window.location.href = "../index.html";

}