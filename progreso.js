// =====================================================
// SISTEMA CENTRAL DE PROGRESO
// Juegos de Catequesis
// =====================================================

const CLAVE_PROGRESO = "catequesisProgreso";

// -----------------------------------------------------
// PROGRESO INICIAL
// -----------------------------------------------------

const progresoInicial = {
    puntos: 0,
    vidas: 3,
    nivel: 1,

    mejorRacha: 0,
    rachaActual: 0,

    preguntasCorrectas: 0,
    preguntasIncorrectas: 0,

    juegosCompletados: 0,

    mejorPuntaje: 0,

    logros: [],

    juegos: {
        biblia: 0,
        memoria: 0,
        mandamientos: 0,
        espiritu: 0,
        sacramentos: 0,
        virtudes: 0,
        misericordia: 0,
        oraciones: 0,
        verdaderoFalso: 0,
        relampago: 0,
        rompecabezas: 0,
        desafio: 0
    }
};


// =====================================================
// OBTENER PROGRESO
// =====================================================

function obtenerProgreso() {

    const guardado = localStorage.getItem(CLAVE_PROGRESO);

    if (!guardado) {
        return JSON.parse(JSON.stringify(progresoInicial));
    }

    try {

        const progreso = JSON.parse(guardado);

        return {
            ...progresoInicial,
            ...progreso,

            juegos: {
                ...progresoInicial.juegos,
                ...(progreso.juegos || {})
            },

            logros: progreso.logros || []
        };

    } catch (error) {

        console.error("Error al cargar el progreso:", error);

        return JSON.parse(JSON.stringify(progresoInicial));
    }
}


// =====================================================
// GUARDAR PROGRESO
// =====================================================

function guardarProgreso(progreso) {

    localStorage.setItem(
        CLAVE_PROGRESO,
        JSON.stringify(progreso)
    );
}


// =====================================================
// ACTUALIZAR PUNTOS
// =====================================================

function agregarPuntos(cantidad) {

    const progreso = obtenerProgreso();

    progreso.puntos += cantidad;

    if (progreso.puntos < 0) {
        progreso.puntos = 0;
    }

    if (progreso.puntos > progreso.mejorPuntaje) {
        progreso.mejorPuntaje = progreso.puntos;
    }

    actualizarNivel(progreso);

    guardarProgreso(progreso);

    return progreso;
}


// =====================================================
// PERDER VIDA
// =====================================================

function perderVidaGlobal() {

    const progreso = obtenerProgreso();

    if (progreso.vidas > 0) {
        progreso.vidas--;
    }

    if (progreso.vidas <= 0) {
        progreso.vidas = 3;
    }

    progreso.rachaActual = 0;

    guardarProgreso(progreso);

    return progreso;
}


// =====================================================
// RECUPERAR VIDA
// =====================================================

function recuperarVida() {

    const progreso = obtenerProgreso();

    if (progreso.vidas < 3) {
        progreso.vidas++;
    }

    guardarProgreso(progreso);

    return progreso;
}


// =====================================================
// RESPUESTA CORRECTA
// =====================================================

function registrarCorrecta() {

    const progreso = obtenerProgreso();

    progreso.preguntasCorrectas++;

    progreso.rachaActual++;

    if (progreso.rachaActual > progreso.mejorRacha) {
        progreso.mejorRacha = progreso.rachaActual;
    }

    guardarProgreso(progreso);

    comprobarLogros();

    return progreso;
}


// =====================================================
// RESPUESTA INCORRECTA
// =====================================================

function registrarIncorrecta() {

    const progreso = obtenerProgreso();

    progreso.preguntasIncorrectas++;

    progreso.rachaActual = 0;

    guardarProgreso(progreso);

    return progreso;
}


// =====================================================
// REGISTRAR JUEGO COMPLETADO
// =====================================================

function registrarJuegoCompletado(nombreJuego) {

    const progreso = obtenerProgreso();

    if (progreso.juegos[nombreJuego] !== undefined) {

        progreso.juegos[nombreJuego]++;

    }

    progreso.juegosCompletados++;

    guardarProgreso(progreso);

    comprobarLogros();

    return progreso;
}


// =====================================================
// CALCULAR NIVEL
// =====================================================

function actualizarNivel(progreso) {

    const puntos = progreso.puntos;

    if (puntos >= 10000) {
        progreso.nivel = 10;
    } else if (puntos >= 8000) {
        progreso.nivel = 9;
    } else if (puntos >= 6500) {
        progreso.nivel = 8;
    } else if (puntos >= 5000) {
        progreso.nivel = 7;
    } else if (puntos >= 4000) {
        progreso.nivel = 6;
    } else if (puntos >= 3000) {
        progreso.nivel = 5;
    } else if (puntos >= 2000) {
        progreso.nivel = 4;
    } else if (puntos >= 1000) {
        progreso.nivel = 3;
    } else if (puntos >= 500) {
        progreso.nivel = 2;
    } else {
        progreso.nivel = 1;
    }
}


// =====================================================
// OBTENER MULTIPLICADOR
// =====================================================

function obtenerMultiplicadorGlobal() {

    const progreso = obtenerProgreso();

    const racha = progreso.rachaActual;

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


// =====================================================
// LOGROS
// =====================================================

function comprobarLogros() {

    const progreso = obtenerProgreso();

    const logros = progreso.logros;

    function agregarLogro(id, nombre, descripcion) {

        if (!logros.some(logro => logro.id === id)) {

            logros.push({
                id: id,
                nombre: nombre,
                descripcion: descripcion
            });

        }
    }


    // Primeros puntos
    if (progreso.puntos >= 100) {

        agregarLogro(
            "primeros-puntos",
            "⭐ Primeros pasos",
            "Conseguiste tus primeros 100 puntos."
        );

    }


    // 500 puntos
    if (progreso.puntos >= 500) {

        agregarLogro(
            "500-puntos",
            "🥉 Estudiante aplicado",
            "Llegaste a 500 puntos."
        );

    }


    // 1000 puntos
    if (progreso.puntos >= 1000) {

        agregarLogro(
            "1000-puntos",
            "🥈 Gran estudiante",
            "Llegaste a 1.000 puntos."
        );

    }


    // 3000 puntos
    if (progreso.puntos >= 3000) {

        agregarLogro(
            "3000-puntos",
            "🥇 Maestro de Catequesis",
            "Llegaste a 3.000 puntos."
        );

    }


    // Racha
    if (progreso.mejorRacha >= 5) {

        agregarLogro(
            "racha-5",
            "🔥 Racha de Fe",
            "Conseguiste 5 respuestas correctas seguidas."
        );

    }


    // 10 juegos
    if (progreso.juegosCompletados >= 10) {

        agregarLogro(
            "10-juegos",
            "🎮 Catequista aventurero",
            "Completaste 10 juegos."
        );

    }


    // Todos los juegos
    const todosCompletados =
        Object.values(progreso.juegos)
            .every(cantidad => cantidad > 0);

    if (todosCompletados) {

        agregarLogro(
            "todos-juegos",
            "🏆 Explorador de la Fe",
            "Jugaste todos los juegos."
        );

    }


    // 50 correctas
    if (progreso.preguntasCorrectas >= 50) {

        agregarLogro(
            "50-correctas",
            "📖 Conocedor de la Palabra",
            "Respondiste 50 preguntas correctamente."
        );

    }


    guardarProgreso(progreso);
}


// =====================================================
// OBTENER LOGROS
// =====================================================

function obtenerLogros() {

    return obtenerProgreso().logros;
}


// =====================================================
// REINICIAR TODO
// =====================================================

function reiniciarProgreso() {

    const confirmar = confirm(
        "⚠️ ¿Estás seguro?\n\n" +
        "Se eliminarán todos tus puntos, nivel, récords y logros."
    );

    if (!confirmar) {
        return;
    }

    localStorage.removeItem(CLAVE_PROGRESO);

    alert(
        "🔄 Progreso reiniciado.\n\n" +
        "¡Puedes comenzar una nueva aventura!"
    );

    location.reload();
}


// =====================================================
// MOSTRAR DATOS EN PANTALLA
// =====================================================

function mostrarProgreso(idPuntos, idVidas, idNivel) {

    const progreso = obtenerProgreso();

    const elementoPuntos = document.getElementById(idPuntos);
    const elementoVidas = document.getElementById(idVidas);
    const elementoNivel = document.getElementById(idNivel);

    if (elementoPuntos) {
        elementoPuntos.textContent = progreso.puntos;
    }

    if (elementoVidas) {
        elementoVidas.textContent = progreso.vidas;
    }

    if (elementoNivel) {
        elementoNivel.textContent = progreso.nivel;
    }
}


// =====================================================
// INICIALIZACIÓN
// =====================================================

comprobarLogros();