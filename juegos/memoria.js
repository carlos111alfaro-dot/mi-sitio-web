// ==========================================
// PAREJAS DE CATEQUESIS
// ==========================================

const parejas = [

    {
        id: 1,
        emoji: "💧",
        texto: "Bautismo",
        pareja: "Sacramento"
    },

    {
        id: 2,
        emoji: "🔥",
        texto: "Sabiduría",
        pareja: "Don del Espíritu Santo"
    },

    {
        id: 3,
        emoji: "❤️",
        texto: "Fe",
        pareja: "Virtud teologal"
    },

    {
        id: 4,
        emoji: "😇",
        texto: "Prudencia",
        pareja: "Virtud cardinal"
    },

    {
        id: 5,
        emoji: "📖",
        texto: "Génesis",
        pareja: "Primer libro de la Biblia"
    },

    {
        id: 6,
        emoji: "🙏",
        texto: "Padre Nuestro",
        pareja: "Oración cristiana"
    }

];


// ==========================================
// VARIABLES
// ==========================================

let cartas = [];

let primeraCarta = null;

let segundaCarta = null;

let bloqueo = false;

let movimientos = 0;

let puntos = 0;

let parejasEncontradas = 0;

let tiempo = 60;

let temporizador;

// ------------------------------------------
// Racha propia del juego
// ------------------------------------------

let rachaMemoria = 0;

let mejorRachaMemoria = 0;

// ------------------------------------------
// Evitar guardar la partida dos veces
// ------------------------------------------

let progresoGuardado = false;


// ==========================================
// CREAR CARTAS
// ==========================================

function crearCartas() {

    cartas = [];


    parejas.forEach(pareja => {

        cartas.push({

            id: pareja.id,

            emoji: pareja.emoji,

            texto: pareja.texto,

            grupo: pareja.id

        });


        cartas.push({

            id: pareja.id,

            emoji: pareja.emoji,

            texto: pareja.pareja,

            grupo: pareja.id

        });

    });


    cartas =
        cartas.sort(
            () => Math.random() - 0.5
        );

}


// ==========================================
// MOSTRAR TABLERO
// ==========================================

function mostrarTablero() {

    const tablero =
        document.getElementById("tablero");


    tablero.innerHTML = "";


    cartas.forEach((carta, indice) => {

        const elemento =
            document.createElement("div");


        elemento.className =
            "carta";


        elemento.dataset.indice =
            indice;


        elemento.innerHTML = `

            <div class="carta-interior">

                <div class="carta-detras">
                    ❓
                </div>

                <div class="carta-frente">

                    <div>

                        <div style="font-size:35px">
                            ${carta.emoji}
                        </div>

                        ${carta.texto}

                    </div>

                </div>

            </div>

        `;


        elemento.addEventListener(
            "click",
            () => voltearCarta(elemento)
        );


        tablero.appendChild(elemento);

    });

}


// ==========================================
// VOLTEAR CARTA
// ==========================================

function voltearCarta(elemento) {

    if (bloqueo)
        return;


    if (
        elemento.classList.contains(
            "volteada"
        )
    )
        return;


    if (
        elemento.classList.contains(
            "encontrada"
        )
    )
        return;


    elemento.classList.add(
        "volteada"
    );


    if (!primeraCarta) {

        primeraCarta = elemento;

        return;

    }


    segundaCarta = elemento;

    movimientos++;


    document
        .getElementById("movimientos")
        .textContent =
        movimientos;


    comprobarPareja();

}


// ==========================================
// COMPROBAR PAREJA
// ==========================================

function comprobarPareja() {

    bloqueo = true;


    const indice1 =
        primeraCarta.dataset.indice;


    const indice2 =
        segundaCarta.dataset.indice;


    const carta1 =
        cartas[indice1];


    const carta2 =
        cartas[indice2];


    if (
        carta1.grupo ===
        carta2.grupo
    ) {

        // ==================================
        // PAREJA CORRECTA
        // ==================================

        puntos += 100;

        parejasEncontradas++;

        rachaMemoria++;


        if (
            rachaMemoria >
            mejorRachaMemoria
        ) {

            mejorRachaMemoria =
                rachaMemoria;

        }


        primeraCarta.classList.add(
            "encontrada"
        );


        segundaCarta.classList.add(
            "encontrada"
        );


        document
            .getElementById("puntos")
            .textContent =
            puntos;


        document
            .getElementById("parejas")
            .textContent =
            `${parejasEncontradas}/6`;


        document
            .getElementById("mensaje")
            .textContent =
            "🎉 ¡Pareja encontrada! +100 puntos";


        reiniciarSeleccion();


        if (
            parejasEncontradas ===
            parejas.length
        ) {

            setTimeout(
                finalizarMemoria,
                700
            );

        }


    } else {

        // ==================================
        // PAREJA INCORRECTA
        // ==================================

        puntos = Math.max(
            0,
            puntos - 20
        );

        rachaMemoria = 0;


        document
            .getElementById("puntos")
            .textContent =
            puntos;


        document
            .getElementById("mensaje")
            .textContent =
            "😅 No coinciden. ¡Inténtalo otra vez!";


        setTimeout(() => {

            primeraCarta.classList.remove(
                "volteada"
            );


            segundaCarta.classList.remove(
                "volteada"
            );


            reiniciarSeleccion();

        }, 900);

    }

}


// ==========================================
// REINICIAR SELECCIÓN
// ==========================================

function reiniciarSeleccion() {

    primeraCarta = null;

    segundaCarta = null;

    bloqueo = false;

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

                detenerTemporizador();

                finalizarMemoria();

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
// GUARDAR PROGRESO GLOBAL
// ==========================================

function guardarProgresoGlobal() {

    // Evitar guardar dos veces

    if (progresoGuardado) {
        return;
    }


    progresoGuardado = true;


    // --------------------------------------
    // COMPROBAR PROGRESO.JS
    // --------------------------------------

    if (
        typeof obtenerProgreso !==
        "function"
    ) {

        console.error(
            "No se encontró progreso.js. " +
            "Verifica memoria.html."
        );

        return;

    }


    // --------------------------------------
    // GUARDAR PUNTOS
    // --------------------------------------

    agregarPuntos(puntos);


    // --------------------------------------
    // REGISTRAR PAREJAS CORRECTAS
    // --------------------------------------

    for (
        let i = 0;
        i < parejasEncontradas;
        i++
    ) {

        registrarCorrecta();

    }


    // --------------------------------------
    // CALCULAR INTENTOS INCORRECTOS
    // --------------------------------------

    // Cada movimiento representa un intento.
    // Una pareja encontrada consume un movimiento.
    // Los demás movimientos fueron intentos incorrectos.

    const movimientosIncorrectos =
        Math.max(
            0,
            movimientos - parejasEncontradas
        );


    for (
        let i = 0;
        i < movimientosIncorrectos;
        i++
    ) {

        registrarIncorrecta();

    }


    // --------------------------------------
    // GUARDAR MEJOR RACHA
    // --------------------------------------

    const progreso =
        obtenerProgreso();


    if (
        mejorRachaMemoria >
        progreso.mejorRacha
    ) {

        progreso.mejorRacha =
            mejorRachaMemoria;

    }


    // --------------------------------------
    // REGISTRAR JUEGO
    // --------------------------------------

    registrarJuegoCompletado(
        "memoria"
    );


    // --------------------------------------
    // COMPROBAR LOGROS
    // --------------------------------------

    comprobarLogros();


    // --------------------------------------
    // GUARDAR
    // --------------------------------------

    guardarProgreso(
        obtenerProgreso()
    );


    console.log(
        "✅ Progreso de Memoria guardado:",
        obtenerProgreso()
    );

}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarMemoria() {

    // Evitar que finalice varias veces

    if (progresoGuardado) {
        return;
    }


    detenerTemporizador();


    // ======================================
    // GUARDAR PROGRESO GLOBAL
    // ======================================

    guardarProgresoGlobal();


    // ======================================
    // OCULTAR TABLERO
    // ======================================

    document
        .getElementById("tablero")
        .style.display =
        "none";


    document
        .getElementById("mensaje")
        .style.display =
        "none";


    // ======================================
    // MOSTRAR RESULTADO
    // ======================================

    document
        .getElementById("resultado")
        .classList
        .remove("oculto");


    document
        .getElementById("puntosFinal")
        .textContent =
        puntos;


    document
        .getElementById("movimientosFinal")
        .textContent =
        movimientos;


    document
        .getElementById("tiempoFinal")
        .textContent =
        60 - tiempo;


    let mensaje;


    if (
        parejasEncontradas ===
        parejas.length
    ) {

        mensaje =
            "🏆 ¡Excelente memoria! Encontraste todas las parejas.";

    } else {

        mensaje =
            "⏰ Se acabó el tiempo. ¡Vuelve a intentarlo!";

    }


    document
        .getElementById("mensajeFinal")
        .textContent =
        mensaje;

}


// ==========================================
// REINICIAR JUEGO
// ==========================================

function reiniciarMemoria() {

    detenerTemporizador();


    puntos = 0;

    movimientos = 0;

    parejasEncontradas = 0;

    tiempo = 60;

    primeraCarta = null;

    segundaCarta = null;

    bloqueo = false;

    rachaMemoria = 0;

    mejorRachaMemoria = 0;

    progresoGuardado = false;


    document
        .getElementById("puntos")
        .textContent =
        0;


    document
        .getElementById("movimientos")
        .textContent =
        0;


    document
        .getElementById("parejas")
        .textContent =
        "0/6";


    document
        .getElementById("tiempo")
        .textContent =
        60;


    document
        .getElementById("resultado")
        .classList
        .add("oculto");


    document
        .getElementById("tablero")
        .style.display =
        "grid";


    document
        .getElementById("mensaje")
        .style.display =
        "block";


    document
        .getElementById("mensaje")
        .textContent =
        "Encuentra las parejas";


    crearCartas();

    mostrarTablero();

    iniciarTemporizador();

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

reiniciarMemoria();