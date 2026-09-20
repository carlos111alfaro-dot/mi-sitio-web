// ==========================================
// JUEGO: LOS 7 DONES DEL ESPÍRITU SANTO
// ==========================================


const dones = [

    {
        id: "sabiduria",
        nombre: "Sabiduría",
        icono: "🧠",
        descripcion:
            "Nos ayuda a valorar las cosas desde la fe y a reconocer lo que verdaderamente nos acerca a Dios."
    },

    {
        id: "entendimiento",
        nombre: "Entendimiento",
        icono: "💡",
        descripcion:
            "Nos ayuda a comprender mejor las verdades de la fe."
    },

    {
        id: "consejo",
        nombre: "Consejo",
        icono: "🧭",
        descripcion:
            "Nos ayuda a elegir el camino correcto cuando debemos tomar una decisión."
    },

    {
        id: "fortaleza",
        nombre: "Fortaleza",
        icono: "💪",
        descripcion:
            "Nos da fuerza y valentía para hacer el bien y superar las dificultades."
    },

    {
        id: "ciencia",
        nombre: "Ciencia",
        icono: "🔎",
        descripcion:
            "Nos ayuda a reconocer a Dios en la creación y a utilizar correctamente las cosas creadas."
    },

    {
        id: "piedad",
        nombre: "Piedad",
        icono: "❤️",
        descripcion:
            "Nos mueve a amar a Dios como Padre y a tratar a los demás con amor."
    },

    {
        id: "temor",
        nombre: "Temor de Dios",
        icono: "🙏",
        descripcion:
            "Nos lleva a respetar y amar a Dios y a evitar alejarnos de Él."
    }

];


// ==========================================
// VARIABLES
// ==========================================

let puntos = 0;
let vidas = 3;
let combo = 0;
let mejorCombo = 0;
let aciertos = 0;
let tiempo = 90;

let cartaSeleccionada = null;
let juegoTerminado = false;
let intervalo;


// ==========================================
// INICIAR
// ==========================================

function iniciarJuego() {

    puntos = 0;
    vidas = 3;
    combo = 0;
    mejorCombo = 0;
    aciertos = 0;
    tiempo = 90;

    cartaSeleccionada = null;
    juegoTerminado = false;

    document.getElementById("resultado").classList.add("oculto");

    actualizarEstadisticas();
    crearCartas();
    iniciarTemporizador();

    mostrarMensaje(
        "🎮 ¡Comienza el desafío! Selecciona una tarjeta y colócala en el Don correcto."
    );
}


// ==========================================
// CREAR CARTAS
// ==========================================

function crearCartas() {

    const zona = document.getElementById("zonaCartas");

    zona.innerHTML = "";

    let lista = [...dones];

    mezclar(lista);

    lista.forEach((don, indice) => {

        const carta = document.createElement("div");

        carta.className = "carta-desafio";

        carta.draggable = true;

        carta.dataset.id = don.id;

        carta.innerHTML = `
            <div class="carta-icono">${don.icono}</div>

            <h3>Desafío ${indice + 1}</h3>

            <p>${don.descripcion}</p>
        `;


        // ==================================
        // CLIC
        // ==================================

        carta.addEventListener("click", function () {

            seleccionarCarta(carta);

        });


        // ==================================
        // ARRASTRAR
        // ==================================

        carta.addEventListener("dragstart", function () {

            cartaSeleccionada = carta;

            carta.classList.add("seleccionada");

            activarZonas();

        });


        carta.addEventListener("dragend", function () {

            carta.classList.remove("seleccionada");

            desactivarZonas();

        });


        zona.appendChild(carta);

    });

}


// ==========================================
// SELECCIONAR CARTA
// ==========================================

function seleccionarCarta(carta) {

    if (juegoTerminado) {
        return;
    }

    document.querySelectorAll(".carta-desafio")
        .forEach(c => c.classList.remove("seleccionada"));

    cartaSeleccionada = carta;

    carta.classList.add("seleccionada");

    activarZonas();

    mostrarMensaje(
        "👉 Ahora selecciona el Don del Espíritu Santo que corresponde."
    );
}


// ==========================================
// ACTIVAR ZONAS
// ==========================================

function activarZonas() {

    document.querySelectorAll(".zona-don")
        .forEach(zona => {

            zona.classList.add("arrastrando");

        });

}


// ==========================================
// DESACTIVAR ZONAS
// ==========================================

function desactivarZonas() {

    document.querySelectorAll(".zona-don")
        .forEach(zona => {

            zona.classList.remove("arrastrando");

        });

}


// ==========================================
// CONFIGURAR ZONAS
// ==========================================

document.querySelectorAll(".zona-don")
    .forEach(zona => {


        // ------------------------------
        // DRAG OVER
        // ------------------------------

        zona.addEventListener("dragover", function (evento) {

            evento.preventDefault();

        });


        // ------------------------------
        // DROP
        // ------------------------------

        zona.addEventListener("drop", function (evento) {

            evento.preventDefault();

            if (cartaSeleccionada) {

                comprobarRespuesta(
                    cartaSeleccionada,
                    zona
                );

            }

        });


        // ------------------------------
        // CLIC
        // ------------------------------

        zona.addEventListener("click", function () {

            if (cartaSeleccionada) {

                comprobarRespuesta(
                    cartaSeleccionada,
                    zona
                );

            }

        });

    });


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta(carta, zona) {

    if (juegoTerminado) {
        return;
    }

    const respuestaCorrecta = carta.dataset.id;

    const respuestaJugador = zona.dataset.id;


    // ======================================
    // CORRECTA
    // ======================================

    if (respuestaCorrecta === respuestaJugador) {

        aciertos++;

        combo++;

        if (combo > mejorCombo) {
            mejorCombo = combo;
        }


        let puntosGanados = 100;


        // BONIFICACIÓN POR COMBO

        if (combo >= 3) {

            puntosGanados += 50;

        }


        puntos += puntosGanados;


        carta.classList.remove("seleccionada");

        carta.classList.add("correcta");

        zona.classList.add("correcta");


        mostrarMensaje(
            `✅ ¡Correcto! +${puntosGanados} puntos 🔥 Combo x${combo}`
        );


        cartaSeleccionada = null;

        desactivarZonas();


        // ==================================
        // COMPROBAR SI TERMINÓ
        // ==================================

        if (aciertos === dones.length) {

            finalizarJuego(
                "🎉 ¡Excelente! Has clasificado correctamente los 7 Dones del Espíritu Santo."
            );

        }

    }


    // ======================================
    // INCORRECTA
    // ======================================

    else {

        vidas--;

        combo = 0;

        zona.classList.add("incorrecta");


        setTimeout(() => {

            zona.classList.remove("incorrecta");

        }, 500);


        mostrarMensaje(
            "❌ No es correcto. ¡Piensa un poco y vuelve a intentarlo!"
        );


        cartaSeleccionada.classList.remove("seleccionada");

        cartaSeleccionada = null;

        desactivarZonas();


        if (vidas <= 0) {

            finalizarJuego(
                "😢 Te has quedado sin vidas. ¡Estudia los Dones y vuelve a intentarlo!"
            );

        }

    }


    actualizarEstadisticas();

}


// ==========================================
// MEZCLAR
// ==========================================

function mezclar(array) {

    for (let i = array.length - 1; i > 0; i--) {

        const j = Math.floor(
            Math.random() * (i + 1)
        );

        [
            array[i],
            array[j]
        ] = [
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

    intervalo = setInterval(() => {

        if (juegoTerminado) {

            clearInterval(intervalo);

            return;

        }

        tiempo--;

        actualizarEstadisticas();


        if (tiempo <= 0) {

            clearInterval(intervalo);

            finalizarJuego(
                "⏰ Se terminó el tiempo. ¡Vuelve a intentarlo!"
            );

        }

    }, 1000);

}


// ==========================================
// ACTUALIZAR ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    document.getElementById("puntos").textContent = puntos;

    document.getElementById("vidas").textContent = vidas;

    document.getElementById("combo").textContent = combo;

    document.getElementById("tiempo").textContent = tiempo;

}


// ==========================================
// MENSAJE
// ==========================================

function mostrarMensaje(texto) {

    document.getElementById("mensaje").textContent = texto;

}


// ==========================================
// FINALIZAR
// ==========================================

function finalizarJuego(mensaje) {

    if (juegoTerminado) {
        return;
    }

    juegoTerminado = true;

    clearInterval(intervalo);

    cartaSeleccionada = null;

    desactivarZonas();


    document.getElementById("puntosFinal").textContent = puntos;

    document.getElementById("aciertosFinal").textContent =
        aciertos + " / " + dones.length;

    document.getElementById("comboFinal").textContent =
        mejorCombo;


    document.getElementById("mensajeFinal").textContent =
        mensaje;


    document.getElementById("resultado")
        .classList.remove("oculto");


    actualizarEstadisticas();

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
// INICIAR JUEGO
// ==========================================

iniciarJuego();