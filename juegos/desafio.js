// ==========================================
// DESAFÍO FINAL DE CATEQUESIS
// ==========================================

const bancoPreguntas = [

    // ==========================
    // BIBLIA
    // ==========================

    {
        categoria: "Biblia",
        nivel: 1,
        pregunta: "¿Cuál es el primer libro de la Biblia?",
        respuestas: ["Génesis", "Éxodo", "Mateo", "Salmos"],
        correcta: "Génesis"
    },

    {
        categoria: "Biblia",
        nivel: 1,
        pregunta: "¿Quién construyó el arca?",
        respuestas: ["Moisés", "Noé", "Pedro", "Abraham"],
        correcta: "Noé"
    },

    {
        categoria: "Biblia",
        nivel: 1,
        pregunta: "¿Cuántos Evangelios hay?",
        respuestas: ["2", "3", "4", "5"],
        correcta: "4"
    },

    {
        categoria: "Biblia",
        nivel: 2,
        pregunta: "¿Quién recibió los Diez Mandamientos?",
        respuestas: ["Moisés", "David", "Pedro", "Pablo"],
        correcta: "Moisés"
    },

    {
        categoria: "Biblia",
        nivel: 2,
        pregunta: "¿Quién bautizó a Jesús?",
        respuestas: ["San Pedro", "Juan el Bautista", "San Pablo", "San José"],
        correcta: "Juan el Bautista"
    },

    // ==========================
    // MANDAMIENTOS
    // ==========================

    {
        categoria: "Mandamientos",
        nivel: 1,
        pregunta: "¿Cuántos Mandamientos de la Ley de Dios hay?",
        respuestas: ["7", "8", "10", "12"],
        correcta: "10"
    },

    {
        categoria: "Mandamientos",
        nivel: 1,
        pregunta: "¿Cuál es el primer mandamiento?",
        respuestas: [
            "No matarás",
            "Amarás a Dios sobre todas las cosas",
            "No robarás",
            "Honrarás a tu padre y madre"
        ],
        correcta: "Amarás a Dios sobre todas las cosas"
    },

    {
        categoria: "Mandamientos",
        nivel: 2,
        pregunta: "¿Qué mandamiento dice: 'Honrarás a tu padre y a tu madre'?",
        respuestas: ["Segundo", "Tercero", "Cuarto", "Quinto"],
        correcta: "Cuarto"
    },

    // ==========================
    // SACRAMENTOS
    // ==========================

    {
        categoria: "Sacramentos",
        nivel: 1,
        pregunta: "¿Cuántos sacramentos tiene la Iglesia Católica?",
        respuestas: ["5", "6", "7", "10"],
        correcta: "7"
    },

    {
        categoria: "Sacramentos",
        nivel: 1,
        pregunta: "¿Cuál es el sacramento que nos hace hijos de Dios?",
        respuestas: [
            "Bautismo",
            "Confirmación",
            "Matrimonio",
            "Orden Sacerdotal"
        ],
        correcta: "Bautismo"
    },

    {
        categoria: "Sacramentos",
        nivel: 2,
        pregunta: "¿Qué sacramento fortalece la gracia recibida en el Bautismo?",
        respuestas: [
            "Eucaristía",
            "Confirmación",
            "Reconciliación",
            "Matrimonio"
        ],
        correcta: "Confirmación"
    },

    {
        categoria: "Sacramentos",
        nivel: 3,
        pregunta: "¿En qué sacramento recibimos a Jesús realmente presente?",
        respuestas: [
            "Bautismo",
            "Confirmación",
            "Eucaristía",
            "Unción de los enfermos"
        ],
        correcta: "Eucaristía"
    },

    // ==========================
    // ESPÍRITU SANTO
    // ==========================

    {
        categoria: "Espíritu Santo",
        nivel: 1,
        pregunta: "¿Cuántos dones del Espíritu Santo conocemos tradicionalmente?",
        respuestas: ["5", "6", "7", "9"],
        correcta: "7"
    },

    {
        categoria: "Espíritu Santo",
        nivel: 2,
        pregunta: "¿Cuál de estos es un don del Espíritu Santo?",
        respuestas: [
            "Sabiduría",
            "Orgullo",
            "Envidia",
            "Pereza"
        ],
        correcta: "Sabiduría"
    },

    {
        categoria: "Espíritu Santo",
        nivel: 3,
        pregunta: "¿Cuál de estos NO es un don del Espíritu Santo?",
        respuestas: [
            "Consejo",
            "Fortaleza",
            "Envidia",
            "Entendimiento"
        ],
        correcta: "Envidia"
    },

    // ==========================
    // VIRTUDES Y PECADOS
    // ==========================

    {
        categoria: "Virtudes y Pecados",
        nivel: 1,
        pregunta: "¿Cuáles son las virtudes teologales?",
        respuestas: [
            "Fe, Esperanza y Caridad",
            "Prudencia, Justicia y Fortaleza",
            "Fe, Justicia y Templanza",
            "Esperanza, Fortaleza y Prudencia"
        ],
        correcta: "Fe, Esperanza y Caridad"
    },

    {
        categoria: "Virtudes y Pecados",
        nivel: 2,
        pregunta: "¿Cuál es un pecado capital?",
        respuestas: [
            "Caridad",
            "Prudencia",
            "Soberbia",
            "Esperanza"
        ],
        correcta: "Soberbia"
    },

    {
        categoria: "Virtudes y Pecados",
        nivel: 2,
        pregunta: "¿Cuál de estas es una virtud cardinal?",
        respuestas: [
            "Justicia",
            "Envidia",
            "Avaricia",
            "Gula"
        ],
        correcta: "Justicia"
    },

    // ==========================
    // OBRAS DE MISERICORDIA
    // ==========================

    {
        categoria: "Obras de Misericordia",
        nivel: 2,
        pregunta: "¿Cuál es una obra de misericordia corporal?",
        respuestas: [
            "Dar de comer al hambriento",
            "Dar buen consejo",
            "Perdonar las ofensas",
            "Consolar al triste"
        ],
        correcta: "Dar de comer al hambriento"
    },

    {
        categoria: "Obras de Misericordia",
        nivel: 2,
        pregunta: "¿Cuál es una obra de misericordia espiritual?",
        respuestas: [
            "Dar de beber al sediento",
            "Visitar al enfermo",
            "Dar buen consejo",
            "Vestir al desnudo"
        ],
        correcta: "Dar buen consejo"
    },

    // ==========================
    // ORACIONES
    // ==========================

    {
        categoria: "Oraciones",
        nivel: 1,
        pregunta: "¿Cuál oración comienza con 'Padre nuestro que estás en el cielo'?",
        respuestas: [
            "Ave María",
            "Padre Nuestro",
            "Gloria",
            "Credo"
        ],
        correcta: "Padre Nuestro"
    },

    {
        categoria: "Oraciones",
        nivel: 2,
        pregunta: "¿A quién se dirige principalmente el Ave María?",
        respuestas: [
            "A María",
            "A San José",
            "A San Pedro",
            "A Moisés"
        ],
        correcta: "A María"
    },

    {
        categoria: "Oraciones",
        nivel: 2,
        pregunta: "¿Qué oración expresa nuestra profesión de fe?",
        respuestas: [
            "Credo",
            "Ave María",
            "Salve",
            "Gloria"
        ],
        correcta: "Credo"
    },

    // ==========================
    // CONFIRMACIÓN
    // ==========================

    {
        categoria: "Confirmación",
        nivel: 2,
        pregunta: "¿Qué sacramento recibimos para fortalecer nuestra vida cristiana con el Espíritu Santo?",
        respuestas: [
            "Bautismo",
            "Confirmación",
            "Matrimonio",
            "Reconciliación"
        ],
        correcta: "Confirmación"
    },

    {
        categoria: "Confirmación",
        nivel: 3,
        pregunta: "¿Quién es el principal protagonista de la Confirmación?",
        respuestas: [
            "El Espíritu Santo",
            "San Pedro",
            "San José",
            "El catequista"
        ],
        correcta: "El Espíritu Santo"
    },

    // ==========================
    // PRIMERA COMUNIÓN
    // ==========================

    {
        categoria: "Primera Comunión",
        nivel: 2,
        pregunta: "¿Qué recibimos en la Sagrada Comunión?",
        respuestas: [
            "Solo un símbolo",
            "El Cuerpo y la Sangre de Cristo",
            "Agua bendita",
            "Un recuerdo"
        ],
        correcta: "El Cuerpo y la Sangre de Cristo"
    },

    {
        categoria: "Primera Comunión",
        nivel: 3,
        pregunta: "¿Qué sacramento está relacionado directamente con la Sagrada Comunión?",
        respuestas: [
            "Eucaristía",
            "Bautismo",
            "Matrimonio",
            "Unción de los enfermos"
        ],
        correcta: "Eucaristía"
    },

    // ==========================
    // CATEQUESIS GENERAL
    // ==========================

    {
        categoria: "Catequesis",
        nivel: 1,
        pregunta: "¿Quién es la madre de Jesús?",
        respuestas: [
            "Santa Marta",
            "La Virgen María",
            "Santa Ana",
            "Santa Isabel"
        ],
        correcta: "La Virgen María"
    },

    {
        categoria: "Catequesis",
        nivel: 2,
        pregunta: "¿Quién es Jesús para los cristianos?",
        respuestas: [
            "Un profeta solamente",
            "El Hijo de Dios",
            "Un rey terrenal",
            "Un filósofo"
        ],
        correcta: "El Hijo de Dios"
    },

    {
        categoria: "Catequesis",
        nivel: 3,
        pregunta: "¿Cuál es el mandamiento principal que nos enseñó Jesús?",
        respuestas: [
            "Amar a Dios y al prójimo",
            "Tener riquezas",
            "Buscar fama",
            "Ser superior a los demás"
        ],
        correcta: "Amar a Dios y al prójimo"
    },

    // ==========================
    // VERDADERO / FALSO
    // ==========================

    {
        categoria: "Verdadero o Falso",
        nivel: 3,
        pregunta: "El Bautismo es uno de los siete sacramentos.",
        respuestas: ["Verdadero", "Falso"],
        correcta: "Verdadero"
    },

    {
        categoria: "Verdadero o Falso",
        nivel: 3,
        pregunta: "La envidia es una virtud teologal.",
        respuestas: ["Verdadero", "Falso"],
        correcta: "Falso"
    },

    {
        categoria: "Verdadero o Falso",
        nivel: 4,
        pregunta: "El Credo es una profesión de fe.",
        respuestas: ["Verdadero", "Falso"],
        correcta: "Verdadero"
    },

    {
        categoria: "Verdadero o Falso",
        nivel: 4,
        pregunta: "Existen solamente cinco sacramentos.",
        respuestas: ["Verdadero", "Falso"],
        correcta: "Falso"
    }
];


// ==========================================
// VARIABLES
// ==========================================

let preguntas = [];
let preguntaActual = 0;

let puntos = 0;
let vidas = 3;

let racha = 0;
let mejorRacha = 0;

let correctas = 0;
let incorrectas = 0;

let nivelActual = 1;

let tiempo = 15;
let intervalo;


// ==========================================
// INICIAR
// ==========================================

function iniciarJuego() {

    puntos = 0;
    vidas = 3;
    racha = 0;
    mejorRacha = 0;
    correctas = 0;
    incorrectas = 0;
    nivelActual = 1;

    preguntas = [...bancoPreguntas]
        .sort(() => Math.random() - 0.5)
        .slice(0, 20);

    preguntaActual = 0;

    document.getElementById("pantallaFinal").classList.add("oculto");
    document.getElementById("juego").classList.remove("oculto");

    actualizarEstadisticas();
    mostrarPregunta();
}


// ==========================================
// MOSTRAR PREGUNTA
// ==========================================

function mostrarPregunta() {

    clearInterval(intervalo);

    if (preguntaActual >= preguntas.length) {
        finalizarJuego();
        return;
    }

    const datos = preguntas[preguntaActual];

    nivelActual = calcularNivel(preguntaActual);

    document.getElementById("nivelPregunta").textContent = nivelActual;
    document.getElementById("categoria").textContent = datos.categoria;

    document.getElementById("progresoTexto").textContent =
        `Pregunta ${preguntaActual + 1} de ${preguntas.length}`;

    document.getElementById("pregunta").textContent =
        datos.pregunta;

    document.getElementById("mensaje").textContent = "";

    const contenedor =
        document.getElementById("respuestas");

    contenedor.innerHTML = "";

    let respuestas = [...datos.respuestas];

    respuestas.sort(() => Math.random() - 0.5);

    respuestas.forEach(respuesta => {

        const boton = document.createElement("button");

        boton.className = "respuesta";
        boton.textContent = respuesta;

        boton.onclick = () => comprobarRespuesta(
            respuesta,
            boton
        );

        contenedor.appendChild(boton);
    });

    actualizarProgreso();
    iniciarTemporizador();
}


// ==========================================
// NIVEL
// ==========================================

function calcularNivel(numero) {

    if (numero < 5) {
        return 1;
    }

    if (numero < 10) {
        return 2;
    }

    if (numero < 15) {
        return 3;
    }

    return 4;
}


// ==========================================
// TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    tiempo = 15;

    document.getElementById("tiempo").textContent = tiempo;

    intervalo = setInterval(() => {

        tiempo--;

        document.getElementById("tiempo").textContent = tiempo;

        if (tiempo <= 0) {

            clearInterval(intervalo);

            tiempoAgotado();
        }

    }, 1000);
}


// ==========================================
// TIEMPO AGOTADO
// ==========================================

function tiempoAgotado() {

    vidas--;
    incorrectas++;

    racha = 0;

    actualizarEstadisticas();

    document.getElementById("mensaje").textContent =
        "⏰ ¡Se acabó el tiempo!";

    bloquearRespuestas();

    setTimeout(() => {

        comprobarFin();

    }, 1000);
}


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta(respuesta, boton) {

    clearInterval(intervalo);

    bloquearRespuestas();

    const datos = preguntas[preguntaActual];

    if (respuesta === datos.correcta) {

        boton.classList.add("correcta");

        correctas++;
        racha++;

        if (racha > mejorRacha) {
            mejorRacha = racha;
        }

        let multiplicador = obtenerMultiplicador();

        let puntosGanados = 100 * multiplicador;

        puntosGanados += tiempo * 5;

        puntos += puntosGanados;

        document.getElementById("mensaje").textContent =
            `✅ ¡Correcto! +${puntosGanados} puntos`;

    } else {

        boton.classList.add("incorrecta");

        vidas--;
        incorrectas++;

        racha = 0;

        document.getElementById("mensaje").textContent =
            `❌ Incorrecto. La respuesta era: ${datos.correcta}`;

        document
            .querySelectorAll(".respuesta")
            .forEach(b => {

                if (b.textContent === datos.correcta) {
                    b.classList.add("correcta");
                }

            });
    }

    actualizarEstadisticas();

    setTimeout(() => {

        comprobarFin();

    }, 1200);
}


// ==========================================
// MULTIPLICADOR
// ==========================================

function obtenerMultiplicador() {

    if (racha >= 10) {
        return 4;
    }

    if (racha >= 6) {
        return 3;
    }

    if (racha >= 3) {
        return 2;
    }

    return 1;
}


// ==========================================
// BLOQUEAR RESPUESTAS
// ==========================================

function bloquearRespuestas() {

    document
        .querySelectorAll(".respuesta")
        .forEach(boton => {

            boton.disabled = true;

        });
}


// ==========================================
// COMPROBAR FIN
// ==========================================

function comprobarFin() {

    if (vidas <= 0) {

        finalizarJuego();

        return;
    }

    preguntaActual++;

    mostrarPregunta();
}


// ==========================================
// ACTUALIZAR ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    document.getElementById("puntos").textContent = puntos;
    document.getElementById("vidas").textContent = vidas;
    document.getElementById("nivel").textContent = nivelActual;
    document.getElementById("racha").textContent = racha;
}


// ==========================================
// PROGRESO
// ==========================================

function actualizarProgreso() {

    const porcentaje =
        ((preguntaActual) / preguntas.length) * 100;

    document.getElementById("barraProgreso").style.width =
        porcentaje + "%";
}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarJuego() {

    clearInterval(intervalo);

    document.getElementById("juego").classList.add("oculto");

    document.getElementById("pantallaFinal")
        .classList.remove("oculto");

    document.getElementById("puntosFinal")
        .textContent = puntos;

    document.getElementById("correctasFinal")
        .textContent = correctas;

    document.getElementById("rachaFinal")
        .textContent = mejorRacha;

    generarLogros();

    let porcentaje =
        Math.round((correctas / preguntas.length) * 100);

    if (vidas <= 0) {

        document.getElementById("mensajeFinal").textContent =
            `Has respondido correctamente ${porcentaje}% de las preguntas. ¡Sigue practicando!`;

    } else {

        document.getElementById("mensajeFinal").textContent =
            `¡Excelente! Has completado el Desafío Final con ${porcentaje}% de respuestas correctas.`;
    }
}


// ==========================================
// LOGROS
// ==========================================

function generarLogros() {

    const contenedor =
        document.getElementById("logros");

    contenedor.innerHTML = "";

    let logros = [];

    if (correctas >= 15) {
        logros.push("📖 Maestro de Catequesis");
    }

    if (correctas >= 10) {
        logros.push("⭐ Gran Estudiante");
    }

    if (mejorRacha >= 5) {
        logros.push("🔥 Racha de Fe");
    }

    if (puntos >= 2000) {
        logros.push("💎 Experto en Catequesis");
    }

    if (correctas === preguntas.length) {
        logros.push("👑 ¡Perfecto!");
    }

    if (logros.length === 0) {
        logros.push("🌱 Semilla de Fe");
    }

    logros.forEach(logro => {

        const elemento = document.createElement("div");

        elemento.className = "logro";
        elemento.textContent = logro;

        contenedor.appendChild(elemento);

    });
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
    window.location.href = "../index.html";
}


// ==========================================
// INICIAR AUTOMÁTICAMENTE
// ==========================================

iniciarJuego();