// ==========================================
// JUEGO: LOS 7 SACRAMENTOS
// ==========================================


const sacramentos = [

    {
        id: "bautismo",
        nombre: "Bautismo",
        categoria: "iniciacion",
        icono: "💧",
        descripcion:
            "Es el sacramento por el que comenzamos nuestra vida cristiana y somos incorporados a la Iglesia."
    },

    {
        id: "confirmacion",
        nombre: "Confirmación",
        categoria: "iniciacion",
        icono: "🔥",
        descripcion:
            "Fortalece la gracia recibida en el Bautismo y nos ayuda a vivir y anunciar nuestra fe."
    },

    {
        id: "eucaristia",
        nombre: "Eucaristía",
        categoria: "iniciacion",
        icono: "🍞",
        descripcion:
            "Celebramos la presencia de Jesucristo y recibimos el alimento espiritual."
    },

    {
        id: "penitencia",
        nombre: "Penitencia o Reconciliación",
        categoria: "sanacion",
        icono: "🙏",
        descripcion:
            "Nos permite recibir el perdón de Dios y reconciliarnos con Él."
    },

    {
        id: "uncion",
        nombre: "Unción de los enfermos",
        categoria: "sanacion",
        icono: "🕊️",
        descripcion:
            "Es un sacramento que ofrece consuelo, fortaleza y gracia a los enfermos."
    },

    {
        id: "orden",
        nombre: "Orden sacerdotal",
        categoria: "servicio",
        icono: "⛪",
        descripcion:
            "Está orientado al servicio de la Iglesia mediante el ministerio ordenado."
    },

    {
        id: "matrimonio",
        nombre: "Matrimonio",
        categoria: "servicio",
        icono: "💍",
        descripcion:
            "Une a un hombre y una mujer en una alianza de vida y amor, abierta a la familia."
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

    crearSacramentos();

    iniciarTemporizador();


    mostrarMensaje(
        "🎮 ¡Comienza! Selecciona un sacramento y colócalo en su categoría."
    );

}


// ==========================================
// CREAR SACRAMENTOS
// ==========================================

function crearSacramentos() {

    const zona =
        document.getElementById(
            "zonaSacramentos"
        );


    zona.innerHTML = "";


    let lista = [...sacramentos];


    mezclar(lista);


    lista.forEach((sacramento, indice) => {

        const carta =
            document.createElement("div");


        carta.className =
            "carta-sacramento";


        carta.draggable = true;


        carta.dataset.id =
            sacramento.id;


        carta.dataset.categoria =
            sacramento.categoria;


        carta.innerHTML = `

            <div class="icono-sacramento">
                ${sacramento.icono}
            </div>

            <h3>
                ${sacramento.nombre}
            </h3>

            <p>
                ${sacramento.descripcion}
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
        // ARRASTRAR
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
        .querySelectorAll(
            ".carta-sacramento"
        )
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
        "👉 Ahora selecciona la categoría correcta."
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


        // ------------------------------
        // DRAG OVER
        // ------------------------------

        categoria.addEventListener(
            "dragover",
            function(evento) {

                evento.preventDefault();

            }
        );


        // ------------------------------
        // DROP
        // ------------------------------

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


        // ------------------------------
        // CLIC
        // ------------------------------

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


    const categoriaCorrecta =
        carta.dataset.categoria;


    const categoriaJugador =
        categoria.dataset.categoria;


    // ======================================
    // RESPUESTA CORRECTA
    // ======================================

    if (
        categoriaCorrecta ===
        categoriaJugador
    ) {

        aciertos++;

        combo++;


        if (combo > mejorCombo) {

            mejorCombo = combo;

        }


        let puntosGanados = 100;


        // BONIFICACIÓN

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


        // ==================================
        // ¿TERMINÓ?
        // ==================================

        if (
            aciertos ===
            sacramentos.length
        ) {

            finalizarJuego(
                "🎉 ¡Excelente! Has clasificado correctamente los 7 Sacramentos."
            );

        }

    }


    // ======================================
    // RESPUESTA INCORRECTA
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
            "❌ Esa no es la categoría correcta. ¡Inténtalo nuevamente!"
        );


        cartaSeleccionada.classList.remove(
            "seleccionada"
        );


        cartaSeleccionada = null;


        desactivarCategorias();


        if (vidas <= 0) {

            finalizarJuego(
                "😢 Te has quedado sin vidas. ¡Repasa los Sacramentos y vuelve a jugar!"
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


    intervalo = setInterval(() => {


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
// MOSTRAR MENSAJE
// ==========================================

function mostrarMensaje(texto) {

    document
        .getElementById("mensaje")
        .textContent =
        texto;

}


// ==========================================
// FINALIZAR JUEGO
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
        sacramentos.length;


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