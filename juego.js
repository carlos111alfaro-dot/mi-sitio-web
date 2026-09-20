// =====================================================
// JUEGOS DE CATEQUESIS
// SISTEMA PRINCIPAL
// =====================================================


// -----------------------------------------------------
// ACTUALIZAR ESTADÍSTICAS DEL MENÚ
// -----------------------------------------------------

function actualizarDatos() {

    const progreso = obtenerProgreso();

    const puntos = document.getElementById("puntos");
    const vidas = document.getElementById("vidas");
    const nivel = document.getElementById("nivel");

    if (puntos) {
        puntos.textContent = progreso.puntos;
    }

    if (vidas) {
        vidas.textContent = progreso.vidas;
    }

    if (nivel) {
        nivel.textContent = progreso.nivel;
    }
}


// -----------------------------------------------------
// ABRIR JUEGO
// -----------------------------------------------------

function abrirJuego(juego) {

    if (juego === "biblia") {
        window.location.href = "juegos/biblia.html";
        return;
    }

    if (juego === "memoria") {
        window.location.href = "juegos/memoria.html";
        return;
    }

    if (juego === "mandamientos") {
        window.location.href = "juegos/mandamientos.html";
        return;
    }

    if (juego === "espiritu") {
        window.location.href = "juegos/espiritu.html";
        return;
    }

    if (juego === "sacramentos") {
        window.location.href = "juegos/sacramentos.html";
        return;
    }

    if (juego === "virtudes") {
        window.location.href = "juegos/virtudes.html";
        return;
    }

    if (juego === "misericordia") {
        window.location.href = "juegos/obras.html";
        return;
    }

    if (juego === "oraciones") {
        window.location.href = "juegos/oraciones.html";
        return;
    }

    if (juego === "verdadero") {
        window.location.href = "juegos/verdadero.html";
        return;
    }

    if (juego === "relampago") {
        window.location.href = "juegos/relampago.html";
        return;
    }

    if (juego === "puzzle") {
        window.location.href = "juegos/rompecabezas.html";
        return;
    }

    if (juego === "final") {
        window.location.href = "juegos/desafio.html";
        return;
    }

    alert("🎮 Este juego todavía está en construcción.");
}


// -----------------------------------------------------
// MOSTRAR LOGROS
// -----------------------------------------------------

function mostrarLogrosMenu() {

    const progreso = obtenerProgreso();

    const contador =
        document.getElementById("cantidadLogros");

    if (contador) {
        contador.textContent = progreso.logros.length;
    }
}


// -----------------------------------------------------
// INICIAR MENÚ
// -----------------------------------------------------

actualizarDatos();
mostrarLogrosMenu();