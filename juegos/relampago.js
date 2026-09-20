// ==========================================
// RETO RELÁMPAGO
// ==========================================


// ==========================================
// BANCO DE PREGUNTAS
// ==========================================

const preguntas = [

    // BIBLIA

    {
        categoria: "📖 Biblia",
        pregunta: "¿Quién construyó el arca?",
        respuestas: [
            "Noé",
            "Moisés",
            "Pedro",
            "Pablo"
        ],
        correcta: "Noé"
    },

    {
        categoria: "📖 Biblia",
        pregunta: "¿Cuál es el primer libro de la Biblia?",
        respuestas: [
            "Génesis",
            "Éxodo",
            "Salmos",
            "Mateo"
        ],
        correcta: "Génesis"
    },

    {
        categoria: "📖 Biblia",
        pregunta: "¿Dónde nació Jesús?",
        respuestas: [
            "Belén",
            "Nazaret",
            "Jerusalén",
            "Roma"
        ],
        correcta: "Belén"
    },

    {
        categoria: "📖 Biblia",
        pregunta: "¿Cuántos Evangelios hay?",
        respuestas: [
            "4",
            "3",
            "5",
            "7"
        ],
        correcta: "4"
    },

    {
        categoria: "📖 Biblia",
        pregunta: "¿Quién bautizó a Jesús?",
        respuestas: [
            "Juan el Bautista",
            "Pedro",
            "Moisés",
            "Pablo"
        ],
        correcta: "Juan el Bautista"
    },


    // MANDAMIENTOS

    {
        categoria: "📜 Mandamientos",
        pregunta: "¿Cuál es el primer mandamiento?",
        respuestas: [
            "Amarás a Dios sobre todas las cosas",
            "No matarás",
            "No robarás",
            "Honrarás a tus padres"
        ],
        correcta: "Amarás a Dios sobre todas las cosas"
    },

    {
        categoria: "📜 Mandamientos",
        pregunta: "¿Qué mandamiento dice 'No robarás'?",
        respuestas: [
            "Séptimo",
            "Quinto",
            "Segundo",
            "Décimo"
        ],
        correcta: "Séptimo"
    },

    {
        categoria: "📜 Mandamientos",
        pregunta: "¿Qué debemos hacer según el cuarto mandamiento?",
        respuestas: [
            "Honrar a padre y madre",
            "No matar",
            "No robar",
            "No mentir"
        ],
        correcta: "Honrar a padre y madre"
    },


    // SACRAMENTOS

    {
        categoria: "⛪ Sacramentos",
        pregunta: "¿Cuántos sacramentos tiene la Iglesia Católica?",
        respuestas: [
            "7",
            "5",
            "10",
            "12"
        ],
        correcta: "7"
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "¿Cuál es el primer sacramento que recibimos?",
        respuestas: [
            "Bautismo",
            "Confirmación",
            "Eucaristía",
            "Matrimonio"
        ],
        correcta: "Bautismo"
    },

    {
        categoria: "⛪ Sacramentos",
        pregunta: "¿Qué sacramento fortalece la gracia recibida en el Bautismo?",
        respuestas: [
            "Confirmación",
            "Matrimonio",
            "Orden Sacerdotal",
            "Unción de los Enfermos"
        ],
        correcta: "Confirmación"
    },


    // ESPÍRITU SANTO

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "¿Cuál es un don del Espíritu Santo?",
        respuestas: [
            "Sabiduría",
            "Avaricia",
            "Envidia",
            "Gula"
        ],
        correcta: "Sabiduría"
    },

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "¿Cuántos dones del Espíritu Santo estudiamos en catequesis?",
        respuestas: [
            "7",
            "5",
            "10",
            "12"
        ],
        correcta: "7"
    },

    {
        categoria: "🕊️ Espíritu Santo",
        pregunta: "¿Cuál de estos es un don del Espíritu Santo?",
        respuestas: [
            "Fortaleza",
            "Soberbia",
            "Ira",
            "Pereza"
        ],
        correcta: "Fortaleza"
    },


    // VIRTUDES

    {
        categoria: "💙 Virtudes",
        pregunta: "¿Cuál es una virtud teologal?",
        respuestas: [
            "Fe",
            "Gula",
            "Ira",
            "Avaricia"
        ],
        correcta: "Fe"
    },

    {
        categoria: "💙 Virtudes",
        pregunta: "¿Cuál es una virtud cardinal?",
        respuestas: [
            "Prudencia",
            "Soberbia",
            "Envidia",
            "Lujuria"
        ],
        correcta: "Prudencia"
    },

    {
        categoria: "💙 Virtudes",
        pregunta: "¿Cuál de estas es una virtud teologal?",
        respuestas: [
            "Caridad",
            "Gula",
            "Pereza",
            "Avaricia"
        ],
        correcta: "Caridad"
    },


    // PECADOS

    {
        categoria: "🔴 Pecados Capitales",
        pregunta: "¿Cuál es un pecado capital?",
        respuestas: [
            "Soberbia",
            "Prudencia",
            "Justicia",
            "Caridad"
        ],
        correcta: "Soberbia"
    },

    {
        categoria: "🔴 Pecados Capitales",
        pregunta: "¿Cuál de estos es un pecado capital?",
        respuestas: [
            "Gula",
            "Fortaleza",
            "Esperanza",
            "Fe"
        ],
        correcta: "Gula"
    },


    // MISERICORDIA

    {
        categoria: "❤️ Misericordia",
        pregunta: "¿Cuál es una obra de misericordia corporal?",
        respuestas: [
            "Dar de comer al hambriento",
            "Dar buen consejo",
            "Perdonar las ofensas",
            "Enseñar al que no sabe"
        ],
        correcta: "Dar de comer al hambriento"
    },

    {
        categoria: "❤️ Misericordia",
        pregunta: "¿Cuál es una obra de misericordia espiritual?",
        respuestas: [
            "Enseñar al que no sabe",
            "Dar de beber al sediento",
            "Vestir al desnudo",
            "Visitar al enfermo"
        ],
        correcta: "Enseñar al que no sabe"
    },


    // ORACIONES

    {
        categoria: "🙏 Oraciones",
        pregunta: "¿Qué oración enseñó Jesús a sus discípulos?",
        respuestas: [
            "Padre Nuestro",
            "Salve",
            "Gloria",
            "Credo"
        ],
        correcta: "Padre Nuestro"
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "¿A quién está dedicada principalmente el Ave María?",
        respuestas: [
            "A la Virgen María",
            "A San Pedro",
            "A San Pablo",
            "A Moisés"
        ],
        correcta: "A la Virgen María"
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "¿Qué oración expresa nuestra profesión de fe?",
        respuestas: [
            "Credo",
            "Salve",
            "Ave María",
            "Gloria"
        ],
        correcta: "Credo"
    },

    {
        categoria: "🙏 Oraciones",
        pregunta: "¿Con qué palabra terminan muchas oraciones cristianas?",
        respuestas: [
            "Amén",
            "Aleluya",
            "Hosanna",
            "Paz"
        ],
        correcta: "Amén"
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

let multiplicador = 1;

let tiempo = 7;

let temporizador;

let respondiendo = false;


// ==========================================
// INICIAR
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    iniciarJuego
);


// ==========================================
// MEZCLAR
// ==========================================

function mezclar(array) {

    return array.sort(
        () => Math.random() - 0.5
    );

}


// ==========================================
// INICIAR JUEGO
// ==========================================

function iniciarJuego() {

    clearInterval(temporizador);

    preguntasJuego =
        mezclar([...preguntas])
        .slice(0, 20);

    preguntaActual = 0;

    puntos = 0;

    vidas = 3;

    racha = 0;

    mejorRacha = 0;

    correctas = 0;

    multiplicador = 1;

    tiempo = 7;

    respondiendo = false;


    document
        .getElementById("zonaJuego")
        .classList
        .remove("oculto");


    document
        .getElementById("resultado")
        .classList
        .add("oculto");


    actualizarEstadisticas();

    mostrarPregunta();

}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    if (
        preguntaActual >=
        preguntasJuego.length
    ) {

        finalizarJuego();

        return;

    }


    respondiendo = false;


    const pregunta =
        preguntasJuego[preguntaActual];


    document
        .getElementById("numeroPregunta")
        .textContent =
        `Reto ${preguntaActual + 1}`;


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
        .getElementById("barraProgreso")
        .style
        .width =
        (
            preguntaActual /
            preguntasJuego.length *
            100
        ) + "%";


    document
        .getElementById("mensaje")
        .textContent = "";


    document
        .getElementById("mensaje")
        .className =
        "mensaje";


    const contenedor =
        document.getElementById(
            "respuestas"
        );


    contenedor.innerHTML = "";


    const respuestas =
        mezclar([
            ...pregunta.respuestas
        ]);


    respuestas.forEach(
        respuesta => {

            const boton =
                document.createElement(
                    "button"
                );


            boton.className =
                "respuesta";


            boton.textContent =
                respuesta;


            boton.onclick = () => {

                responder(
                    boton,
                    respuesta
                );

            };


            contenedor.appendChild(
                boton
            );

        }
    );


    // TIEMPO SEGÚN LA PROGRESIÓN

    tiempo = 7;


    iniciarTemporizador();

}


// ==========================================
// TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    clearInterval(temporizador);

    actualizarTiempo();


    temporizador =
        setInterval(() => {

            tiempo--;

            actualizarTiempo();


            if (tiempo <= 0) {

                clearInterval(
                    temporizador
                );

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
        (tiempo / 7 * 100) + "%";

}


// ==========================================
// RESPONDER
// ==========================================

function responder(
    boton,
    respuesta
) {

    if (respondiendo) {

        return;

    }


    respondiendo = true;

    clearInterval(temporizador);


    const pregunta =
        preguntasJuego[preguntaActual];


    const botones =
        document.querySelectorAll(
            ".respuesta"
        );


    botones.forEach(b => {

        b.classList.add(
            "deshabilitada"
        );

    });


    if (
        respuesta ===
        pregunta.correcta
    ) {

        boton.classList.add(
            "correcta"
        );


        correctas++;

        racha++;


        if (
            racha >
            mejorRacha
        ) {

            mejorRacha =
                racha;

        }


        // MULTIPLICADOR

        if (racha >= 10) {

            multiplicador = 4;

        } else if (racha >= 6) {

            multiplicador = 3;

        } else if (racha >= 3) {

            multiplicador = 2;

        } else {

            multiplicador = 1;

        }


        const puntosBase = 100;

        const puntosGanados =
            puntosBase *
            multiplicador;


        puntos +=
            puntosGanados;


        document
            .getElementById("mensaje")
            .textContent =
            `⚡ ¡Correcto! +${puntosGanados} puntos`;


        document
            .getElementById("mensaje")
            .className =
            "mensaje correcto";


    } else {

        boton.classList.add(
            "incorrecta"
        );


        botones.forEach(b => {

            if (
                b.textContent ===
                pregunta.correcta
            ) {

                b.classList.add(
                    "correcta"
                );

            }

        });


        vidas--;

        racha = 0;

        multiplicador = 1;


        document
            .getElementById("mensaje")
            .textContent =
            `❌ Incorrecto. Era: ${pregunta.correcta}`;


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

    }, 1000);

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

    multiplicador = 1;


    const pregunta =
        preguntasJuego[preguntaActual];


    const botones =
        document.querySelectorAll(
            ".respuesta"
        );


    botones.forEach(b => {

        b.classList.add(
            "deshabilitado"
        );


        if (
            b.textContent ===
            pregunta.correcta
        ) {

            b.classList.add(
                "correcta"
            );

        }

    });


    document
        .getElementById("mensaje")
        .textContent =
        `⏰ ¡Muy lento! La respuesta era: ${pregunta.correcta}`;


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
        .getElementById("racha")
        .textContent =
        racha;


    document
        .getElementById("multiplicador")
        .textContent =
        "x" + multiplicador;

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


    if (
        correctas ===
        preguntasJuego.length
    ) {

        mensaje =
            "⚡ ¡INCREÍBLE! Has respondido todos los retos correctamente.";

    } else if (
        correctas >= 16
    ) {

        mensaje =
            "🏆 ¡Excelente velocidad y conocimiento de catequesis!";

    } else if (
        correctas >= 12
    ) {

        mensaje =
            "👏 ¡Muy buen trabajo! Tu conocimiento va creciendo.";

    } else if (
        correctas >= 8
    ) {

        mensaje =
            "😊 ¡Buen esfuerzo! Sigue practicando.";

    } else {

        mensaje =
            "🙏 Sigue aprendiendo y vuelve a intentarlo.";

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