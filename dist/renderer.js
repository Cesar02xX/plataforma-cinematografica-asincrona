import { normalizarTexto, obtenerPeliculasFavoritas, obtenerTextosPelicula } from "./movies.js";
export function crearRenderizador({ document, refs, obtenerEstado, obtenerTextosInterfaz }) {
    let elementoConFocoPrevio = null;
    function crearElemento(etiqueta, clases, texto) {
        const elemento = document.createElement(etiqueta);
        if (clases) {
            elemento.classList.add(...clases);
        }
        if (texto) {
            elemento.textContent = texto;
        }
        return elemento;
    }
    function crearPoster(pelicula, claseImagen, claseRespaldo) {
        const textos = obtenerTextosInterfaz();
        const estado = obtenerEstado();
        const textosPelicula = obtenerTextosPelicula(pelicula, estado.idiomaActual);
        const imagen = document.createElement("img");
        imagen.classList.add(claseImagen);
        imagen.src = pelicula.poster;
        imagen.alt = textos.posterDe(textosPelicula.titulo);
        imagen.loading = "lazy";
        imagen.addEventListener("error", () => {
            const respaldo = crearElemento("div", [claseRespaldo], textos.posterNoDisponible(textosPelicula.titulo));
            imagen.replaceWith(respaldo);
        }, { once: true });
        return imagen;
    }
    function crearTarjetaPelicula(pelicula) {
        const textos = obtenerTextosInterfaz();
        const estado = obtenerEstado();
        const textosPelicula = obtenerTextosPelicula(pelicula, estado.idiomaActual);
        const tarjeta = crearElemento("article", ["tarjeta"]);
        tarjeta.dataset.id = String(pelicula.id);
        tarjeta.tabIndex = 0;
        const poster = crearPoster(pelicula, "tarjeta__poster", "poster-respaldo");
        const contenido = crearElemento("div", ["tarjeta__contenido"]);
        const titulo = crearElemento("h2", ["tarjeta__titulo"], textosPelicula.titulo);
        const meta = crearElemento("p", ["tarjeta__meta"]);
        const anio = crearElemento("span", [], String(pelicula.anio));
        const separador = crearElemento("span", [], "|");
        const genero = crearElemento("span", [], textosPelicula.genero);
        const acciones = crearElemento("div", ["tarjeta__acciones"]);
        const botonDetalles = crearElemento("button", ["boton", "boton--detalles"], textos.verDetalles);
        const botonFavorito = crearElemento("button", ["boton", "boton--favorito"], "\u2606");
        const esFavorita = estado.favoritos.has(pelicula.id);
        botonDetalles.type = "button";
        botonDetalles.dataset.accion = "detalles";
        botonFavorito.type = "button";
        botonFavorito.dataset.accion = "favorito";
        botonFavorito.setAttribute("aria-pressed", String(esFavorita));
        if (esFavorita) {
            botonFavorito.classList.add("boton--favorito-activo");
            botonFavorito.textContent = "\u2605";
            botonFavorito.setAttribute("aria-label", textos.quitarFavorita(textosPelicula.titulo));
        }
        else {
            botonFavorito.setAttribute("aria-label", textos.marcarFavorita(textosPelicula.titulo));
        }
        meta.append(anio, separador, genero);
        acciones.append(botonDetalles, botonFavorito);
        contenido.append(titulo, meta, acciones);
        tarjeta.append(poster, contenido);
        return tarjeta;
    }
    function renderizarPeliculas(listaPeliculas, contenedor = refs.galeriaPeliculas, mensajeVacio) {
        const textos = obtenerTextosInterfaz();
        const fragmento = document.createDocumentFragment();
        contenedor.textContent = "";
        if (listaPeliculas.length === 0) {
            contenedor.append(crearElemento("p", ["mensaje-vacio"], mensajeVacio ?? textos.sinResultados));
            return;
        }
        listaPeliculas.forEach((pelicula) => {
            fragmento.append(crearTarjetaPelicula(pelicula));
        });
        contenedor.append(fragmento);
    }
    function renderizarFavoritos() {
        const textos = obtenerTextosInterfaz();
        const estado = obtenerEstado();
        const terminoBusqueda = estado.terminoBusqueda.trim();
        const mensajeVacio = terminoBusqueda ? textos.sinFavoritasBusqueda : textos.sinFavoritas;
        const peliculasFavoritas = obtenerPeliculasFavoritas(estado.peliculasCargadas, estado.favoritos).filter((pelicula) => {
            if (!terminoBusqueda) {
                return true;
            }
            const textosPelicula = obtenerTextosPelicula(pelicula, estado.idiomaActual);
            const busquedaNormalizada = normalizarTexto(terminoBusqueda);
            return [
                textosPelicula.titulo,
                textosPelicula.genero,
                textosPelicula.director,
                String(pelicula.anio)
            ]
                .join(" ")
                .toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, "")
                .includes(busquedaNormalizada);
        });
        renderizarPeliculas(peliculasFavoritas, refs.galeriaFavoritos, mensajeVacio);
    }
    function renderizarGalerias(listaPeliculas = obtenerEstado().peliculasVisibles) {
        renderizarPeliculas(listaPeliculas, refs.galeriaPeliculas);
        renderizarFavoritos();
    }
    function mostrarDetalles(pelicula) {
        if (!pelicula) {
            return;
        }
        const textos = obtenerTextosInterfaz();
        const estado = obtenerEstado();
        const textosPelicula = obtenerTextosPelicula(pelicula, estado.idiomaActual);
        elementoConFocoPrevio = document.activeElement;
        estado.peliculaModalActiva = pelicula;
        refs.modalCuerpo.textContent = "";
        const poster = crearPoster(pelicula, "modal__poster", "modal__poster-respaldo");
        const posterMarco = crearElemento("div", ["modal__poster-marco"]);
        const info = crearElemento("div", ["modal__info"]);
        const encabezado = crearElemento("div", ["modal__encabezado"]);
        const titulo = crearElemento("h2", [], textosPelicula.titulo);
        titulo.id = "modalTitulo";
        const detalle = crearElemento("p", ["modal__detalle"]);
        const anio = crearElemento("span", [], String(pelicula.anio));
        const genero = crearElemento("span", [], textosPelicula.genero);
        const duracion = crearElemento("span", [], pelicula.duracion);
        const descripcionBloque = crearElemento("div", ["modal__descripcion"]);
        const descripcionTitulo = crearElemento("h3", [], textos.resumen);
        const descripcion = crearElemento("p", [], textosPelicula.descripcion);
        const ficha = crearElemento("dl", ["modal__ficha"]);
        const datosFicha = [
            [textos.anio, String(pelicula.anio)],
            [textos.genero, textosPelicula.genero],
            [textos.director, textosPelicula.director],
            [textos.duracion, pelicula.duracion]
        ];
        datosFicha.forEach(([etiqueta, valor]) => {
            const dato = crearElemento("div", ["modal__dato"]);
            const termino = crearElemento("dt", [], etiqueta);
            const descripcionDato = crearElemento("dd", [], valor);
            dato.append(termino, descripcionDato);
            ficha.append(dato);
        });
        posterMarco.append(poster);
        detalle.append(anio, genero, duracion);
        encabezado.append(titulo, detalle);
        descripcionBloque.append(descripcionTitulo, descripcion);
        info.append(encabezado, descripcionBloque, ficha);
        refs.modalCuerpo.append(posterMarco, info);
        refs.modalDetalles.classList.add("modal--abierto");
        refs.modalDetalles.setAttribute("aria-hidden", "false");
        refs.cerrarModalBoton.focus();
    }
    function cerrarModal() {
        const estado = obtenerEstado();
        estado.peliculaModalActiva = null;
        if (elementoConFocoPrevio && "focus" in elementoConFocoPrevio) {
            elementoConFocoPrevio.focus();
        }
        else {
            refs.buscadorPeliculas.focus();
        }
        refs.modalDetalles.classList.remove("modal--abierto");
        refs.modalDetalles.setAttribute("aria-hidden", "true");
        elementoConFocoPrevio = null;
    }
    function actualizarContadorVisual() {
        const estado = obtenerEstado();
        refs.totalFavoritos.textContent = String(estado.contadorFavoritos.obtenerCantidad());
    }
    function actualizarEstadoResultados(cantidad) {
        const textos = obtenerTextosInterfaz();
        const estado = obtenerEstado();
        if (estado.terminoBusqueda.trim()) {
            refs.mensajeEstado.textContent = textos.resultados(cantidad);
            return;
        }
        refs.mensajeEstado.textContent = textos.disponibles(cantidad);
    }
    function actualizarInterfaz() {
        const textos = obtenerTextosInterfaz();
        const estado = obtenerEstado();
        const peliculasFiltradas = estado.peliculasVisibles;
        document.documentElement.lang = textos.lang;
        document.title = textos.documentTitle;
        refs.tituloPrincipal.textContent = textos.tituloPrincipal;
        refs.favoritosLabel.textContent = textos.favoritosLabel;
        refs.favoritosTexto.textContent = textos.favoritosTexto;
        refs.botonVerFavoritos.textContent = textos.verFavoritos;
        refs.favoritosSeccionEtiqueta.textContent = textos.favoritasEtiqueta;
        refs.favoritosTitulo.textContent = textos.favoritasTitulo;
        refs.buscadorLabel.textContent = textos.buscadorLabel;
        refs.buscadorPeliculas.placeholder = textos.buscadorPlaceholder;
        refs.limpiarBusqueda.setAttribute("aria-label", textos.limpiarBusqueda);
        refs.spinnerTexto.textContent = textos.spinnerTexto;
        refs.spinnerCarga.setAttribute("aria-label", textos.cargandoAria);
        refs.galeriaPeliculas.setAttribute("aria-label", textos.galeriaAria);
        refs.seccionFavoritos.setAttribute("aria-label", textos.favoritasSeccionAria);
        refs.galeriaFavoritos.setAttribute("aria-label", textos.favoritasGaleriaAria);
        refs.controles.setAttribute("aria-label", textos.controlesAria);
        refs.selectorIdioma.setAttribute("aria-label", textos.idiomaAria);
        refs.cerrarModalBoton.setAttribute("aria-label", textos.cerrarDetalles);
        refs.botonesIdioma.forEach((boton) => {
            const estaActivo = boton.dataset.idioma === estado.idiomaActual;
            boton.classList.toggle("boton-idioma--activo", estaActivo);
            boton.setAttribute("aria-pressed", String(estaActivo));
        });
        if (estado.cargando) {
            refs.mensajeEstado.textContent = textos.solicitando;
            return;
        }
        if (estado.peliculasCargadas.length > 0) {
            renderizarGalerias(peliculasFiltradas);
            actualizarEstadoResultados(peliculasFiltradas.length);
            if (estado.peliculaModalActiva && refs.modalDetalles.classList.contains("modal--abierto")) {
                mostrarDetalles(estado.peliculaModalActiva);
            }
            return;
        }
        refs.mensajeEstado.textContent = textos.preparando;
    }
    function mostrarErrorCarga(textoError) {
        refs.galeriaPeliculas.textContent = "";
        refs.galeriaPeliculas.append(crearElemento("p", ["mensaje-error"], textoError));
    }
    function mostrarSpinner(visible) {
        refs.spinnerCarga.classList.toggle("oculto", !visible);
        refs.galeriaPeliculas.classList.toggle("galeria--oculta", visible);
        obtenerEstado().cargando = visible;
    }
    return {
        crearElemento,
        renderizarPeliculas,
        renderizarFavoritos,
        renderizarGalerias,
        mostrarDetalles,
        cerrarModal,
        actualizarContadorVisual,
        actualizarEstadoResultados,
        actualizarInterfaz,
        mostrarErrorCarga,
        mostrarSpinner
    };
}
//# sourceMappingURL=renderer.js.map