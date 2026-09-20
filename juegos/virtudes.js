// ==========================================
// JUEGO: VIRTUDES Y PECADOS CAPITALES
// ==========================================


const elementos = [

    // ======================================
    // VIRTUDES TEOLOGALES
    // ======================================

    {
        id: "fe",
        nombre: "Fe",
        categoria: "teologal",
        icono: "🙏",
        descripcion:
            "Nos ayuda a creer en Dios y confiar en su palabra."
    },

    {
        id: "esperanza",
        nombre: "Esperanza",
        categoria: "teologal",
        icono: "🌟",
        descripcion:
            "Nos ayuda a confiar en las promesas de Dios y esperar la vida eterna."
    },

    {
        id: "caridad",
        nombre: "Caridad",
        categoria: "teologal",
        icono: "❤️",
        descripcion:
            "Nos mueve a amar a Dios y al prójimo."
    },


    // ======================================
    // VIRTUDES CARDINALES
    // ======================================

    {
        id: "prudencia",
        nombre: "Prudencia",
        categoria: "cardinal",
        icono: "🧭",
        descripcion:
            "Nos ayuda a pensar y actuar correctamente antes de tomar decisiones."
    },

    {
        id: "justicia",
        nombre: "Justicia",
        categoria: "cardinal",
        icono: "⚖️",
        descripcion:
            "Nos lleva a dar a cada persona lo que le corresponde."
    },

    {
        id: "fortaleza",
        nombre: "Fortaleza",
        categoria: "cardinal",
        icono: "💪",
        descripcion:
            "Nos ayuda a permanecer firmes ante las dificultades."
    },

    {
        id: "templanza",
        nombre: "Templanza",
        categoria: "cardinal",
        icono: "⚖️",
        descripcion:
            "Nos ayuda a moderar nuestros deseos y utilizar correctamente los bienes."
    },


    // ======================================
    // PECADOS CAPITALES
    // ======================================

    {
        id: "soberbia",
        nombre: "Soberbia",
        categoria: "pecado",
        icono: "👑",
        descripcion:
            "Exaltación desordenada de uno mismo y falta de humildad."
    },

    {
        id: "avaricia",
        nombre: "Avaricia",
        categoria: "pecado",
        icono: "💰",
        descripcion:
            "Deseo excesivo de acumular riquezas y bienes."
    },

    {
        id: "lujuria",
        nombre: "Lujuria",
        categoria: "pecado",
        icono: "💔",
        descripcion:
            "Deseo desordenado de placer sexual."
    },

    {
        id: "ira",
        nombre: "Ira",
        categoria: "pecado",
        icono: "😡",
        descripcion:
            "Enojo desordenado que puede llevar a causar daño."
    },

    {
        id: "gula",
        nombre: "Gula",
        categoria: "pecado",
        icono: "🍔",
        descripcion:
            "Exceso desordenado en el consumo de comida o bebida."
    },

    {
        id: "envidia",
        nombre: "Envidia",
        categoria: "pecado",
        icono: "😒",
        descripcion:
            "Tristeza o deseo negativo ante el bien que posee otra persona."
    },

    {
        id: "pereza",
        nombre: "Pereza",
        categoria: "pecado",
        icono: "😴",
        descripcion:
            "Falta de disposición para realizar el bien o cumplir los propios deberes."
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
// INICIAR JUEGO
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


    document
        .getElementById("resultado")
        .classList
        .add("oculto");


    actualizarEstadisticas();

    crearTarjetas();

    iniciarTemporizador();


    mostrarMensaje(
        "🎮 ¡Comienza! Selecciona una tarjeta y clasifícala."
    );

}


// ==========================================
// CREAR TARJETAS
// ==========================================

function crearTarjetas() {

    const zona =
        document.getElementById(
            "zonaTarjetas"
        );


    zona.innerHTML = "";


    let lista = [...elementos];


    mezclar(lista);


    lista.forEach(elemento => {

        const carta =
            document.createElement("div");


        carta.className = "carta";


        carta.draggable = true;


        carta.dataset.id =
            elemento.id;


        carta.dataset.categoria =
            elemento.categoria;


        carta.innerHTML = `

            <div class="icono-carta">
                ${elemento.icono}
            </div>

            <h3>
                ${elemento.nombre}
            </h3>

            <p>
                ${elemento.descripcion}
            </p>

        `;


        // ==================================
        // CLIC
        // ==================================

        carta.addEventListener(
            "click",
            function() {

                seleccionarCarta(carta);

            }
        );


        // ==================================
        // DRAG START
        // ==================================

        carta.addEventListener(
            "dragstart",
            function() {

                cartaSeleccionada =
                    carta;

                carta.classList.add(
                    "seleccionada"
                );

                activarCategorias();

            }
        );


        // ==================================
        // DRAG END
        // ==================================

        carta.addEventListener(
            "dragend",
            function() {

                carta.classList.remove(
                    "seleccionada"
                );

                desactivarCategorias();

            }
        );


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


    document
        .querySelectorAll(".carta")
        .forEach(c => {

            c.classList.remove(
                "seleccionada"
            );

        });


    cartaSeleccionada = carta;


    carta.classList.add(
        "seleccionada"
    );


    activarCategorias();


    mostrarMensaje(
        "👉 Ahora selecciona el grupo correcto."
    );

}


// ==========================================
// ACTIVAR CATEGORÍAS
// ==========================================

function activarCategorias() {

    document
        .querySelectorAll(".categoria")
        .forEach(categoria => {

            categoria.classList.add(
                "arrastrando"
            );

        });

}


// ==========================================
// DESACTIVAR CATEGORÍAS
// ==========================================

function desactivarCategorias() {

    document
        .querySelectorAll(".categoria")
        .forEach(categoria => {

            categoria.classList.remove(
                "arrastrando"
            );

        });

}


// ==========================================
// CONFIGURAR CATEGORÍAS
// ==========================================

document
    .querySelectorAll(".categoria")
    .forEach(categoria => {


        // DRAG OVER

        categoria.addEventListener(
            "dragover",
            function(evento) {

                evento.preventDefault();

            }
        );


        // DROP

        categoria.addEventListener(
            "drop",
            function(evento) {

                evento.preventDefault();


                if (cartaSeleccionada) {

                    comprobarRespuesta(
                        cartaSeleccionada,
                        categoria
                    );

                }

            }
        );


        // CLIC

        categoria.addEventListener(
            "click",
            function() {

                if (cartaSeleccionada) {

                    comprobarRespuesta(
                        cartaSeleccionada,
                        categoria
                    );

                }

            }
        );

    });


// ==========================================
// COMPROBAR RESPUESTA
// ==========================================

function comprobarRespuesta(
    carta,
    categoria
) {

    if (juegoTerminado) {
        return;
    }


    const respuestaCorrecta =
        carta.dataset.categoria;


    const respuestaJugador =
        categoria.dataset.categoria;


    // ======================================
    // CORRECTA
    // ======================================

    if (
        respuestaCorrecta ===
        respuestaJugador
    ) {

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


        carta.classList.remove(
            "seleccionada"
        );


        carta.classList.add(
            "correcta"
        );


        categoria.classList.add(
            "correcta"
        );


        setTimeout(() => {

            categoria.classList.remove(
                "correcta"
            );

        }, 700);


        mostrarMensaje(
            `✅ ¡Correcto! +${puntosGanados} puntos 🔥 Combo x${combo}`
        );


        cartaSeleccionada = null;


        desactivarCategorias();


        // ¿TERMINÓ?

        if (
            aciertos ===
            elementos.length
        ) {

            finalizarJuego(
                "🎉 ¡Excelente! Has clasificado correctamente todas las tarjetas."
            );

        }

    }


    // ======================================
    // INCORRECTA
    // ======================================

    else {

        vidas--;

        combo = 0;


        categoria.classList.add(
            "incorrecta"
        );


        setTimeout(() => {

            categoria.classList.remove(
                "incorrecta"
            );

        }, 500);


        mostrarMensaje(
            "❌ No es correcto. ¡Piensa y vuelve a intentarlo!"
        );


        cartaSeleccionada.classList.remove(
            "seleccionada"
        );


        cartaSeleccionada = null;


        desactivarCategorias();


        if (vidas <= 0) {

            finalizarJuego(
                "😢 Te has quedado sin vidas. ¡Repasa las virtudes y pecados y vuelve a jugar!"
            );

        }

    }


    actualizarEstadisticas();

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
                Math.random() * (i + 1)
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
        .getElementById("combo")
        .textContent =
        combo;


    document
        .getElementById("tiempo")
        .textContent =
        tiempo;

}


// ==========================================
// MENSAJE
// ==========================================

function mostrarMensaje(texto) {

    document
        .getElementById("mensaje")
        .textContent =
        texto;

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


    desactivarCategorias();


    document
        .getElementById("puntosFinal")
        .textContent =
        puntos;


    document
        .getElementById("aciertosFinal")
        .textContent =
        aciertos +
        " / " +
        elementos.length;


    document
        .getElementById("comboFinal")
        .textContent =
        mejorCombo;


    document
        .getElementById("mensajeFinal")
        .textContent =
        mensaje;


    document
        .getElementById("resultado")
        .classList
        .remove("oculto");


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

    window.location.href =
        "../index.html";

}


// ==========================================
// INICIAR
// ==========================================

iniciarJuego();