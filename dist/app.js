import { peliculas, textosInterfaz } from "./data.js";
import { cargarServiciosIniciales } from "./services/movie.services.js";
import { crearFiltroPeliculas } from "./cache.js";
import { buscarPeliculaPorId, crearContadorFavoritos, filtrarPeliculasPorTexto, obtenerGeneroReconocido } from "./movies.js";
import { crearRenderizador } from "./renderer.js";
function obtenerElemento(selector) {
    const elemento = document.querySelector(selector);
    if (!elemento) {
        throw new Error(`No se encontro el elemento requerido: ${selector}`);
    }
    return elemento;
}
document.addEventListener("DOMContentLoaded", () => {
    const refs = {
        galeriaPeliculas: obtenerElemento("#galeriaPeliculas"),
        galeriaFavoritos: obtenerElemento("#galeriaFavoritos"),
        spinnerCarga: obtenerElemento("#spinnerCarga"),
        spinnerTexto: obtenerElemento("#spinnerTexto"),
        mensajeEstado: obtenerElemento("#mensajeEstado"),
        totalFavoritos: obtenerElemento("#totalFavoritos"),
        favoritosTexto: obtenerElemento("#favoritosTexto"),
        favoritosLabel: obtenerElemento("#favoritosLabel"),
        botonVerFavoritos: obtenerElemento("#botonVerFavoritos"),
        seccionFavoritos: obtenerElemento("#seccionFavoritos"),
        favoritosSeccionEtiqueta: obtenerElemento("#favoritosSeccionEtiqueta"),
        favoritosTitulo: obtenerElemento("#favoritosTitulo"),
        modalDetalles: obtenerElemento("#modalDetalles"),
        modalCuerpo: obtenerElemento("#modalCuerpo"),
        cerrarModalBoton: obtenerElemento("#cerrarModal"),
        tituloPrincipal: obtenerElemento("#tituloPrincipal"),
        buscadorPeliculas: obtenerElemento("#buscadorPeliculas"),
        buscadorLabel: obtenerElemento("#buscadorLabel"),
        limpiarBusqueda: obtenerElemento("#limpiarBusqueda"),
        controles: obtenerElemento(".controles"),
        selectorIdioma: obtenerElemento(".selector-idioma"),
        botonesIdioma: document.querySelectorAll("[data-idioma]")
    };
    const estado = {
        peliculasCargadas: [],
        peliculasVisibles: [],
        idiomaActual: "es",
        terminoBusqueda: "",
        peliculaModalActiva: null,
        favoritos: new Set(),
        contadorFavoritos: crearContadorFavoritos(),
        cargando: true,
        resenas: [],
        anuncios: []
    };
    const renderizador = crearRenderizador({
        document,
        refs,
        obtenerEstado: () => estado,
        obtenerTextosInterfaz: () => textosInterfaz[estado.idiomaActual]
    });
    const filtroPorGenero = crearFiltroPeliculas(peliculas);
    let solicitudBusqueda = 0;
    function actualizarPeliculasVisiblesConTexto() {
        estado.peliculasVisibles = filtrarPeliculasPorTexto(estado.peliculasCargadas, estado.terminoBusqueda, estado.idiomaActual);
        renderizador.actualizarInterfaz();
    }
    async function actualizarPeliculasVisibles() {
        const termino = estado.terminoBusqueda.trim();
        const generoReconocido = obtenerGeneroReconocido(estado.peliculasCargadas, termino, estado.idiomaActual);
        if (!termino) {
            solicitudBusqueda += 1;
            estado.peliculasVisibles = estado.peliculasCargadas;
            renderizador.actualizarInterfaz();
            return;
        }
        if (generoReconocido) {
            const token = ++solicitudBusqueda;
            const peliculasFiltradas = await filtroPorGenero.filtrar(generoReconocido);
            if (token !== solicitudBusqueda) {
                return;
            }
            estado.peliculasVisibles = peliculasFiltradas;
            renderizador.actualizarInterfaz();
            return;
        }
        solicitudBusqueda += 1;
        actualizarPeliculasVisiblesConTexto();
    }
    function alternarFavorito(pelicula, boton) {
        const textos = textosInterfaz[estado.idiomaActual];
        const textosPelicula = pelicula.textos[estado.idiomaActual];
        if (estado.favoritos.has(pelicula.id)) {
            estado.favoritos.delete(pelicula.id);
            estado.contadorFavoritos.disminuir();
            boton.classList.remove("boton--favorito-activo");
            boton.textContent = "\u2606";
            boton.setAttribute("aria-pressed", "false");
            boton.setAttribute("aria-label", textos.marcarFavorita(textosPelicula.titulo));
        }
        else {
            estado.favoritos.add(pelicula.id);
            estado.contadorFavoritos.incrementar();
            boton.classList.add("boton--favorito-activo");
            boton.textContent = "\u2605";
            boton.setAttribute("aria-pressed", "true");
            boton.setAttribute("aria-label", textos.quitarFavorita(textosPelicula.titulo));
        }
        renderizador.actualizarContadorVisual();
        renderizador.actualizarInterfaz();
    }
    function manejarClickGaleria(evento) {
        const target = evento.target;
        if (!(target instanceof Element)) {
            return;
        }
        const botonAccion = target.closest("[data-accion]");
        const tarjeta = target.closest(".tarjeta");
        if (!tarjeta) {
            return;
        }
        const pelicula = buscarPeliculaPorId(estado.peliculasCargadas, tarjeta.dataset.id);
        if (!pelicula) {
            return;
        }
        if (botonAccion?.dataset.accion === "favorito" && botonAccion instanceof HTMLButtonElement) {
            alternarFavorito(pelicula, botonAccion);
            return;
        }
        renderizador.mostrarDetalles(pelicula);
    }
    function manejarTecladoGaleria(evento) {
        if (evento.key !== "Enter" && evento.key !== " ") {
            return;
        }
        const target = evento.target;
        if (!(target instanceof HTMLElement) || !target.classList.contains("tarjeta")) {
            return;
        }
        evento.preventDefault();
        const pelicula = buscarPeliculaPorId(estado.peliculasCargadas, target.dataset.id);
        renderizador.mostrarDetalles(pelicula);
    }
    async function iniciarAplicacion() {
        let huboError = false;
        try {
            renderizador.mostrarSpinner(true);
            renderizador.actualizarInterfaz();
            const { peliculas: catalogo, resenas, anuncios } = await cargarServiciosIniciales();
            estado.peliculasCargadas = catalogo;
            estado.peliculasVisibles = catalogo;
            estado.resenas = resenas;
            estado.anuncios = anuncios;
            estado.cargando = false;
            await actualizarPeliculasVisibles();
            renderizador.actualizarContadorVisual();
            renderizador.actualizarInterfaz();
        }
        catch (error) {
            huboError = true;
            console.error("No se pudo cargar la galeria de peliculas:", error);
            estado.cargando = false;
            renderizador.mostrarErrorCarga(textosInterfaz[estado.idiomaActual].errorCarga);
            renderizador.renderizarFavoritos();
            refs.mensajeEstado.textContent = textosInterfaz[estado.idiomaActual].errorEstado;
        }
        finally {
            renderizador.mostrarSpinner(false);
            if (!huboError) {
                renderizador.actualizarInterfaz();
            }
        }
    }
    refs.buscadorPeliculas.addEventListener("input", (evento) => {
        const target = evento.target;
        if (!(target instanceof HTMLInputElement)) {
            return;
        }
        estado.terminoBusqueda = target.value;
        void actualizarPeliculasVisibles();
    });
    refs.limpiarBusqueda.addEventListener("click", () => {
        estado.terminoBusqueda = "";
        refs.buscadorPeliculas.value = "";
        void actualizarPeliculasVisibles();
        refs.buscadorPeliculas.focus();
    });
    refs.botonesIdioma.forEach((boton) => {
        boton.addEventListener("click", () => {
            const idioma = boton.dataset.idioma;
            if (idioma !== "es" && idioma !== "en") {
                return;
            }
            estado.idiomaActual = idioma;
            void actualizarPeliculasVisibles();
        });
    });
    refs.galeriaPeliculas.addEventListener("click", manejarClickGaleria);
    refs.galeriaFavoritos.addEventListener("click", manejarClickGaleria);
    refs.galeriaPeliculas.addEventListener("keydown", manejarTecladoGaleria);
    refs.galeriaFavoritos.addEventListener("keydown", manejarTecladoGaleria);
    refs.cerrarModalBoton.addEventListener("click", renderizador.cerrarModal);
    refs.modalDetalles.addEventListener("click", (evento) => {
        const target = evento.target;
        if (!(target instanceof Element)) {
            return;
        }
        if (target.matches("[data-cerrar-modal]")) {
            renderizador.cerrarModal();
        }
    });
    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && refs.modalDetalles.classList.contains("modal--abierto")) {
            renderizador.cerrarModal();
        }
    });
    renderizador.actualizarInterfaz();
    void iniciarAplicacion();
});
//# sourceMappingURL=app.js.map