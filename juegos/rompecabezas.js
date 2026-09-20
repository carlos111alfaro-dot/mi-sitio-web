// ==========================================
// ROMPECABEZAS DE CATEQUESIS
// ==========================================


// ==========================================
// IMÁGENES
// ==========================================

const imagenes = [

    {
        nombre: "San Pedro",
        archivo: "../imagenes/Pedro.jpg"
    },

    {
        nombre: "Virgen María",
        archivo: "../imagenes/Maria.jpg"
    },

    {
        nombre: "San José",
        archivo: "../imagenes/jose.jpg"
    },

    {
        nombre: "Jesús",
        archivo: "../imagenes/Jesus.jpg"
    }

];


// ==========================================
// VARIABLES DEL JUEGO
// ==========================================

let imagenActual = null;

let imagenAnterior = null;

let piezasCorrectas = 0;

let totalPiezas = 9;

let puntos = 0;

let vidas = 3;

let nivel = 1;

let tiempo = 120;

let tiempoMaximo = 120;

let temporizador = null;

let piezaArrastrada = null;

let piezaSeleccionada = null;

let juegoTerminado = false;


// ==========================================
// INICIAR CUANDO CARGA LA PÁGINA
// ==========================================

document.addEventListener(
    "DOMContentLoaded",
    iniciarJuego
);


// ==========================================
// INICIAR JUEGO
// ==========================================

function iniciarJuego() {

    // Detener cualquier temporizador anterior
    detenerTemporizador();


    // Reiniciar valores
    puntos = 0;

    vidas = 3;

    nivel = 1;

    piezasCorrectas = 0;

    totalPiezas = 9;

    tiempo = 120;

    tiempoMaximo = 120;


    piezaArrastrada = null;

    piezaSeleccionada = null;

    juegoTerminado = false;


    // Mostrar zona del juego
    const zonaJuego =
        document.getElementById("zonaJuego");

    if (zonaJuego) {

        zonaJuego.classList.remove(
            "oculto"
        );
    }


    // Ocultar resultado
    const resultado =
        document.getElementById("resultado");

    if (resultado) {

        resultado.classList.add(
            "oculto"
        );
    }


    // Mensaje inicial
    const mensaje =
        document.getElementById("mensaje");

    if (mensaje) {

        mensaje.textContent =
            "🧩 ¡Completa el rompecabezas!";

        mensaje.className =
            "mensaje";
    }


    // Actualizar estadísticas
    actualizarEstadisticas();

    actualizarContador();

    actualizarTiempo();


    // Elegir imagen
    seleccionarImagen();
}


// ==========================================
// SELECCIONAR IMAGEN
// ==========================================

function seleccionarImagen() {

    let nuevaImagen;

    // Evitar repetir inmediatamente la misma imagen
    if (imagenes.length > 1) {

        do {

            nuevaImagen =
                imagenes[
                    Math.floor(
                        Math.random() *
                        imagenes.length
                    )
                ];

        } while (
            nuevaImagen === imagenAnterior
        );

    } else {

        nuevaImagen = imagenes[0];
    }


    imagenActual = nuevaImagen;

    imagenAnterior = nuevaImagen;


    // Mostrar nombre
    const nombre =
        document.getElementById(
            "nombreImagen"
        );

    if (nombre) {

        nombre.textContent =
            imagenActual.nombre;
    }


    crearRompecabezas();
}


// ==========================================
// CREAR ROMPECABEZAS
// ==========================================

function crearRompecabezas() {

    detenerTemporizador();


    const tablero =
        document.getElementById(
            "tablero"
        );

    const banco =
        document.getElementById(
            "bancoPiezas"
        );


    if (!tablero || !banco) {

        console.error(
            "No se encontró el tablero o bancoPiezas."
        );

        return;
    }


    // Limpiar
    tablero.innerHTML = "";

    banco.innerHTML = "";


    piezasCorrectas = 0;


    // ======================================
    // CALCULAR COLUMNAS
    // ======================================

    const columnas =
        Math.sqrt(totalPiezas);


    // ======================================
    // CONFIGURAR TABLERO
    // ======================================

    tablero.style.gridTemplateColumns =
        `repeat(${columnas}, 1fr)`;

    tablero.style.gridTemplateRows =
        `repeat(${columnas}, 1fr)`;


    // ======================================
    // CREAR ESPACIOS
    // ======================================

    for (
        let i = 0;
        i < totalPiezas;
        i++
    ) {

        const espacio =
            document.createElement("div");

        espacio.className =
            "espacio-pieza";

        espacio.dataset.posicion =
            i;


        // Arrastrar
        espacio.addEventListener(
            "dragover",
            permitirSoltar
        );

        espacio.addEventListener(
            "dragleave",
            quitarResaltado
        );

        espacio.addEventListener(
            "drop",
            soltarPieza
        );


        tablero.appendChild(
            espacio
        );
    }


    // ======================================
    // CREAR POSICIONES
    // ======================================

    const posiciones =
        Array.from(
            {
                length: totalPiezas
            },
            (_, i) => i
        );


    // Mezclar posiciones
    const posicionesMezcladas =
        mezclar(posiciones);


    // ======================================
    // CREAR PIEZAS
    // ======================================

    posicionesMezcladas.forEach(
        posicion => {

            const pieza =
                crearPieza(posicion);

            banco.appendChild(
                pieza
            );
        }
    );


    actualizarContador();

    actualizarEstadisticas();

    iniciarTemporizador();
}


// ==========================================
// CREAR PIEZA
// ==========================================

function crearPieza(posicion) {

    const pieza =
        document.createElement("div");


    pieza.className =
        "pieza";


    pieza.draggable = true;


    pieza.dataset.posicion =
        posicion;


    // ======================================
    // IMAGEN
    // ======================================

    pieza.style.backgroundImage =
        `url("${imagenActual.archivo}")`;


    // ======================================
    // COLUMNAS
    // ======================================

    const columnas =
        Math.sqrt(totalPiezas);


    // ======================================
    // FILA Y COLUMNA
    // ======================================

    const fila =
        Math.floor(
            posicion / columnas
        );


    const columna =
        posicion % columnas;


    // ======================================
    // TAMAÑO DE IMAGEN
    // ======================================

    pieza.style.backgroundSize =
        `${columnas * 100}% ${columnas * 100}%`;


    // ======================================
    // POSICIÓN X
    // ======================================

    const porcentajeX =
        columnas === 1
            ? 0
            : (
                columna /
                (columnas - 1)
            ) * 100;


    // ======================================
    // POSICIÓN Y
    // ======================================

    const porcentajeY =
        columnas === 1
            ? 0
            : (
                fila /
                (columnas - 1)
            ) * 100;


    // ======================================
    // POSICIÓN DE LA IMAGEN
    // ======================================

    pieza.style.backgroundPosition =
        `${porcentajeX}% ${porcentajeY}%`;


    // ======================================
    // ARRASTRAR
    // ======================================

    pieza.addEventListener(
        "dragstart",
        comenzarArrastre
    );


    pieza.addEventListener(
        "dragend",
        terminarArrastre
    );


    // ======================================
    // SOPORTE MÓVIL
    // ======================================

    pieza.addEventListener(
        "click",
        function () {

            seleccionarPiezaMovil(
                pieza
            );

        }
    );


    return pieza;
}


// ==========================================
// COMENZAR ARRASTRE
// ==========================================

function comenzarArrastre(evento) {

    if (juegoTerminado) {
        return;
    }


    piezaArrastrada =
        evento.currentTarget;


    piezaArrastrada.classList.add(
        "arrastrando"
    );
}


// ==========================================
// TERMINAR ARRASTRE
// ==========================================

function terminarArrastre() {

    if (piezaArrastrada) {

        piezaArrastrada.classList.remove(
            "arrastrando"
        );
    }

    piezaArrastrada = null;
}


// ==========================================
// PERMITIR SOLTAR
// ==========================================

function permitirSoltar(evento) {

    if (juegoTerminado) {
        return;
    }


    evento.preventDefault();


    evento.currentTarget.classList.add(
        "resaltado"
    );
}


// ==========================================
// QUITAR RESALTADO
// ==========================================

function quitarResaltado(evento) {

    evento.currentTarget.classList.remove(
        "resaltado"
    );
}


// ==========================================
// SOLTAR PIEZA
// ==========================================

function soltarPieza(evento) {

    if (juegoTerminado) {
        return;
    }


    evento.preventDefault();


    const espacio =
        evento.currentTarget;


    espacio.classList.remove(
        "resaltado"
    );


    if (!piezaArrastrada) {
        return;
    }


    colocarPieza(
        piezaArrastrada,
        espacio
    );


    piezaArrastrada = null;
}


// ==========================================
// COLOCAR PIEZA
// ==========================================

function colocarPieza(
    pieza,
    espacio
) {

    if (juegoTerminado) {
        return;
    }


    // Espacio ocupado
    if (espacio.children.length > 0) {

        document
            .getElementById("mensaje")
            .textContent =
            "⚠️ Ese lugar ya está ocupado.";

        return;
    }


    const posicionPieza =
        Number(
            pieza.dataset.posicion
        );


    const posicionEspacio =
        Number(
            espacio.dataset.posicion
        );


    // ======================================
    // PIEZA CORRECTA
    // ======================================

    if (
        posicionPieza ===
        posicionEspacio
    ) {

        espacio.appendChild(
            pieza
        );


        pieza.draggable = false;


        pieza.classList.add(
            "colocada"
        );


        piezasCorrectas++;


        puntos += 100;


        document
            .getElementById("mensaje")
            .textContent =
            "🎉 ¡Pieza correcta! +100 puntos";


        document
            .getElementById("mensaje")
            .className =
            "mensaje correcto";


        actualizarContador();

        actualizarEstadisticas();


        // ==================================
        // ROMPECABEZAS COMPLETO
        // ==================================

        if (
            piezasCorrectas ===
            totalPiezas
        ) {

            completarNivel();

        }


    } else {

        // ==================================
        // PIEZA INCORRECTA
        // ==================================

        vidas--;


        puntos -= 25;


        if (puntos < 0) {
            puntos = 0;
        }


        document
            .getElementById("mensaje")
            .textContent =
            "❌ Esa pieza no corresponde a ese lugar.";


        document
            .getElementById("mensaje")
            .className =
            "mensaje error";


        actualizarEstadisticas();


        // ==================================
        // SIN VIDAS
        // ==================================

        if (vidas <= 0) {

            finalizarJuego(false);

        }

    }
}


// ==========================================
// SELECCIONAR PIEZA EN MÓVIL
// ==========================================

function seleccionarPiezaMovil(pieza) {

    if (juegoTerminado) {
        return;
    }


    // Si ya está colocada
    if (
        pieza.parentElement.classList
            .contains("espacio-pieza")
    ) {

        return;
    }


    // Deseleccionar
    if (
        piezaSeleccionada ===
        pieza
    ) {

        piezaSeleccionada = null;

        pieza.style.outline =
            "none";

        return;
    }


    // Quitar selección anterior
    if (piezaSeleccionada) {

        piezaSeleccionada.style.outline =
            "none";
    }


    piezaSeleccionada =
        pieza;


    pieza.style.outline =
        "4px solid #f39c12";


    document
        .getElementById("mensaje")
        .textContent =
        "👉 Ahora toca el lugar donde quieres colocarla.";
}


// ==========================================
// TOCAR ESPACIO EN MÓVIL
// ==========================================

document.addEventListener(
    "click",
    function (evento) {

        if (!piezaSeleccionada) {
            return;
        }


        if (
            evento.target.classList
                .contains(
                    "espacio-pieza"
                )
        ) {

            colocarPieza(
                piezaSeleccionada,
                evento.target
            );


            piezaSeleccionada.style.outline =
                "none";


            piezaSeleccionada = null;
        }

    }
);


// ==========================================
// CONTADOR DE PIEZAS
// ==========================================

function actualizarContador() {

    const piezas =
        document.getElementById(
            "piezas"
        );


    const contador =
        document.getElementById(
            "contadorPiezas"
        );


    if (piezas) {

        piezas.textContent =
            piezasCorrectas;
    }


    if (contador) {

        contador.textContent =
            `${piezasCorrectas} / ${totalPiezas}`;
    }
}


// ==========================================
// ACTUALIZAR ESTADÍSTICAS
// ==========================================

function actualizarEstadisticas() {

    const elementoPuntos =
        document.getElementById(
            "puntos"
        );


    const elementoVidas =
        document.getElementById(
            "vidas"
        );


    const elementoNivel =
        document.getElementById(
            "nivel"
        );


    if (elementoPuntos) {

        elementoPuntos.textContent =
            puntos;
    }


    if (elementoVidas) {

        elementoVidas.textContent =
            vidas;
    }


    if (elementoNivel) {

        elementoNivel.textContent =
            nivel;
    }
}


// ==========================================
// INICIAR TEMPORIZADOR
// ==========================================

function iniciarTemporizador() {

    detenerTemporizador();


    actualizarTiempo();


    temporizador =
        setInterval(
            function () {

                if (juegoTerminado) {

                    detenerTemporizador();

                    return;
                }


                tiempo--;


                actualizarTiempo();


                if (tiempo <= 0) {

                    tiempo = 0;

                    actualizarTiempo();

                    finalizarJuego(false);
                }

            },
            1000
        );
}


// ==========================================
// DETENER TEMPORIZADOR
// ==========================================

function detenerTemporizador() {

    if (
        temporizador !== null
    ) {

        clearInterval(
            temporizador
        );

        temporizador = null;
    }
}


// ==========================================
// ACTUALIZAR TIEMPO
// ==========================================

function actualizarTiempo() {

    const elementoTiempo =
        document.getElementById(
            "tiempo"
        );


    const barra =
        document.getElementById(
            "barraTiempo"
        );


    if (elementoTiempo) {

        elementoTiempo.textContent =
            tiempo;
    }


    if (barra) {

        let porcentaje =
            (
                tiempo /
                tiempoMaximo
            ) * 100;


        if (porcentaje < 0) {
            porcentaje = 0;
        }


        if (porcentaje > 100) {
            porcentaje = 100;
        }


        barra.style.width =
            porcentaje + "%";
    }
}


// ==========================================
// COMPLETAR NIVEL
// ==========================================

function completarNivel() {

    detenerTemporizador();


    // Premio por tiempo
    const bonus =
        tiempo * 5;


    puntos += bonus;


    document
        .getElementById("mensaje")
        .textContent =
        `🏆 ¡Imagen completada! +${bonus} puntos por tiempo`;


    document
        .getElementById("mensaje")
        .className =
        "mensaje correcto";


    actualizarEstadisticas();


    // ======================================
    // PASAR AL SIGUIENTE NIVEL
    // ======================================

    setTimeout(
        function () {

            if (juegoTerminado) {
                return;
            }


            nivel++;


            // Nivel 2 = 16 piezas
            totalPiezas = 16;


            // 150 segundos
            tiempo = 150;

            tiempoMaximo = 150;


            piezasCorrectas = 0;


            seleccionarImagen();

        },
        1800
    );
}


// ==========================================
// MEZCLAR PIEZAS
// ==========================================

function mezclarPiezas() {

    const banco =
        document.getElementById(
            "bancoPiezas"
        );


    if (!banco) {
        return;
    }


    const piezas =
        [...banco.children];


    const piezasMezcladas =
        mezclar(piezas);


    piezasMezcladas.forEach(
        pieza => {

            banco.appendChild(
                pieza
            );

        }
    );


    document
        .getElementById("mensaje")
        .textContent =
        "🔀 ¡Piezas mezcladas!";
}


// ==========================================
// AYUDA
// ==========================================

function mostrarAyuda() {

    if (juegoTerminado) {
        return;
    }


    puntos -= 50;


    if (puntos < 0) {
        puntos = 0;
    }


    const espacios =
        document.querySelectorAll(
            ".espacio-pieza"
        );


    const piezas =
        document.querySelectorAll(
            "#bancoPiezas .pieza"
        );


    // Buscar una pieza que todavía no
    // esté colocada
    let pieza = null;


    for (
        const elemento of piezas
    ) {

        if (
            !elemento.parentElement
                .classList
                .contains(
                    "espacio-pieza"
                )
        ) {

            pieza = elemento;

            break;
        }
    }


    if (
        pieza &&
        espacios.length > 0
    ) {

        const posicion =
            Number(
                pieza.dataset.posicion
            );


        espacios.forEach(
            espacio => {

                if (
                    Number(
                        espacio.dataset.posicion
                    ) === posicion
                ) {

                    espacio.classList.add(
                        "resaltado"
                    );


                    setTimeout(
                        function () {

                            espacio.classList.remove(
                                "resaltado"
                            );

                        },
                        1500
                    );

                }

            }
        );
    }


    document
        .getElementById("mensaje")
        .textContent =
        "💡 Ayuda utilizada: -50 puntos";


    actualizarEstadisticas();
}


// ==========================================
// FINALIZAR JUEGO
// ==========================================

function finalizarJuego(
    completado
) {

    if (juegoTerminado) {
        return;
    }


    juegoTerminado = true;


    detenerTemporizador();


    piezaArrastrada = null;

    piezaSeleccionada = null;


    // Ocultar juego
    const zonaJuego =
        document.getElementById(
            "zonaJuego"
        );


    if (zonaJuego) {

        zonaJuego.classList.add(
            "oculto"
        );
    }


    // Mostrar resultado
    const resultado =
        document.getElementById(
            "resultado"
        );


    if (resultado) {

        resultado.classList.remove(
            "oculto"
        );
    }


    // Resultados
    const puntosFinal =
        document.getElementById(
            "puntosFinal"
        );


    const piezasFinal =
        document.getElementById(
            "piezasFinal"
        );


    const nivelFinal =
        document.getElementById(
            "nivelFinal"
        );


    if (puntosFinal) {

        puntosFinal.textContent =
            puntos;
    }


    if (piezasFinal) {

        piezasFinal.textContent =
            piezasCorrectas;
    }


    if (nivelFinal) {

        nivelFinal.textContent =
            nivel;
    }


    // Mensaje final
    const mensajeFinal =
        document.getElementById(
            "mensajeFinal"
        );


    if (mensajeFinal) {

        if (completado) {

            mensajeFinal.textContent =
                "🌟 ¡Excelente! Has completado el rompecabezas.";

        } else {

            mensajeFinal.textContent =
                "🙏 Se terminó el reto. ¡Puedes intentarlo nuevamente!";
        }

    }
}


// ==========================================
// REINICIAR JUEGO
// ==========================================

function reiniciarJuego() {

    // Detener completamente
    // el temporizador anterior
    detenerTemporizador();


    // Iniciar inmediatamente
    iniciarJuego();
}


// ==========================================
// VOLVER AL MENÚ
// ==========================================

function volverMenu() {

    detenerTemporizador();


    window.location.href =
        "../index.html";
}


// ==========================================
// MEZCLAR ARRAY
// ==========================================

function mezclar(array) {

    const nuevoArray =
        [...array];


    for (
        let i =
            nuevoArray.length - 1;
        i > 0;
        i--
    ) {

        const j =
            Math.floor(
                Math.random() *
                (i + 1)
            );


        [
            nuevoArray[i],
            nuevoArray[j]
        ] =
        [
            nuevoArray[j],
            nuevoArray[i]
        ];

    }


    return nuevoArray;
}