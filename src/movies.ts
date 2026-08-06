import { peliculas, textosInterfaz } from "./data.js";
import { cargarServiciosIniciales } from "./services/movie.services.js";
import { crearFiltroPeliculas } from "./cache.js";
import { crearRenderizador } from "./renderer.js";
import type { EstadoAplicacion } from "./entities/app-state.js";
import type { ReferenciasDom } from "./entities/dom-refs.js";
import type { Idioma } from "./entities/language.js";
import type { Pelicula } from "./entities/movie.entity.js";
import type { TextosPelicula } from "./entities/movie-text.js";

export function normalizarTexto(texto: string): string {
  return String(texto)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function obtenerTextosPelicula(pelicula: Pelicula, idiomaActual: Idioma): TextosPelicula {
  return pelicula.textos[idiomaActual];
}

export function crearContadorFavoritos(): {
  incrementar: () => number;
  disminuir: () => number;
  obtenerCantidad: () => number;
} {
  let cantidad = 0;

  return {
    incrementar() {
      cantidad += 1;
      return cantidad;
    },
    disminuir() {
      cantidad = Math.max(0, cantidad - 1);
      return cantidad;
    },
    obtenerCantidad() {
      return cantidad;
    }
  };
}

export function filtrarPeliculasPorTexto(
  peliculasLista: Pelicula[],
  terminoBusqueda: string,
  idiomaActual: Idioma
): Pelicula[] {
  const busquedaNormalizada = normalizarTexto(terminoBusqueda.trim());

  if (!busquedaNormalizada) {
    return peliculasLista;
  }

  return peliculasLista.filter((pelicula) => {
    const textos = obtenerTextosPelicula(pelicula, idiomaActual);
    const contenidoBuscable = [
      textos.titulo,
      textos.genero,
      textos.director,
      String(pelicula.anio)
    ].join(" ");

    return normalizarTexto(contenidoBuscable).includes(busquedaNormalizada);
  });
}

export function obtenerPeliculasFavoritas(
  peliculasLista: Pelicula[],
  favoritos: Set<number>
): Pelicula[] {
  return peliculasLista.filter((pelicula) => favoritos.has(pelicula.id));
}

export function buscarPeliculaPorId(
  peliculasLista: Pelicula[],
  id: string | number | null | undefined
): Pelicula | undefined {
  return peliculasLista.find((pelicula) => pelicula.id === Number(id));
}

export function obtenerGeneroReconocido(
  peliculasLista: Pelicula[],
  terminoBusqueda: string,
  idiomaActual: Idioma
): string | null {
  const busquedaNormalizada = normalizarTexto(terminoBusqueda.trim());

  if (!busquedaNormalizada) {
    return null;
  }

  const generos = new Set<string>();

  peliculasLista.forEach((pelicula) => {
    generos.add(obtenerTextosPelicula(pelicula, idiomaActual).genero);
  });

  for (const genero of generos) {
    if (normalizarTexto(genero) === busquedaNormalizada) {
      return genero;
    }
  }

  return null;
}

function obtenerElemento<T extends Element>(selector: string): T {
  const elemento = document.querySelector<T>(selector);

  if (!elemento) {
    throw new Error(`No se encontro el elemento requerido: ${selector}`);
  }

  return elemento;
}

document.addEventListener("DOMContentLoaded", () => {
  const refs: ReferenciasDom = {
    galeriaPeliculas: obtenerElemento<HTMLElement>("#galeriaPeliculas"),
    galeriaFavoritos: obtenerElemento<HTMLElement>("#galeriaFavoritos"),
    spinnerCarga: obtenerElemento<HTMLElement>("#spinnerCarga"),
    spinnerTexto: obtenerElemento<HTMLElement>("#spinnerTexto"),
    mensajeEstado: obtenerElemento<HTMLElement>("#mensajeEstado"),
    totalFavoritos: obtenerElemento<HTMLElement>("#totalFavoritos"),
    favoritosTexto: obtenerElemento<HTMLElement>("#favoritosTexto"),
    favoritosLabel: obtenerElemento<HTMLElement>("#favoritosLabel"),
    botonVerFavoritos: obtenerElemento<HTMLAnchorElement>("#botonVerFavoritos"),
    seccionFavoritos: obtenerElemento<HTMLElement>("#seccionFavoritos"),
    favoritosSeccionEtiqueta: obtenerElemento<HTMLElement>("#favoritosSeccionEtiqueta"),
    favoritosTitulo: obtenerElemento<HTMLElement>("#favoritosTitulo"),
    modalDetalles: obtenerElemento<HTMLElement>("#modalDetalles"),
    modalCuerpo: obtenerElemento<HTMLElement>("#modalCuerpo"),
    cerrarModalBoton: obtenerElemento<HTMLButtonElement>("#cerrarModal"),
    tituloPrincipal: obtenerElemento<HTMLElement>("#tituloPrincipal"),
    buscadorPeliculas: obtenerElemento<HTMLInputElement>("#buscadorPeliculas"),
    buscadorLabel: obtenerElemento<HTMLElement>("#buscadorLabel"),
    limpiarBusqueda: obtenerElemento<HTMLButtonElement>("#limpiarBusqueda"),
    controles: obtenerElemento<HTMLElement>(".controles"),
    selectorIdioma: obtenerElemento<HTMLElement>(".selector-idioma"),
    botonesIdioma: document.querySelectorAll<HTMLButtonElement>("[data-idioma]")
  };

  const estado: EstadoAplicacion = {
    peliculasCargadas: [],
    peliculasVisibles: [],
    idiomaActual: "es",
    terminoBusqueda: "",
    peliculaModalActiva: null,
    favoritos: new Set<number>(),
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

  function actualizarPeliculasVisiblesConTexto(): void {
    estado.peliculasVisibles = filtrarPeliculasPorTexto(
      estado.peliculasCargadas,
      estado.terminoBusqueda,
      estado.idiomaActual
    );
    renderizador.actualizarInterfaz();
  }

  async function actualizarPeliculasVisibles(): Promise<void> {
    const termino = estado.terminoBusqueda.trim();
    const generoReconocido = obtenerGeneroReconocido(
      estado.peliculasCargadas,
      termino,
      estado.idiomaActual
    );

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

  function alternarFavorito(pelicula: Pelicula, boton: HTMLButtonElement): void {
    const textos = textosInterfaz[estado.idiomaActual];
    const textosPelicula = pelicula.textos[estado.idiomaActual];

    if (estado.favoritos.has(pelicula.id)) {
      estado.favoritos.delete(pelicula.id);
      estado.contadorFavoritos.disminuir();
      boton.classList.remove("boton--favorito-activo");
      boton.textContent = "\u2606";
      boton.setAttribute("aria-pressed", "false");
      boton.setAttribute("aria-label", textos.marcarFavorita(textosPelicula.titulo));
    } else {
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

  function manejarClickGaleria(evento: MouseEvent): void {
    const target = evento.target;

    if (!(target instanceof Element)) {
      return;
    }

    const botonAccion = target.closest<HTMLElement>("[data-accion]");
    const tarjeta = target.closest<HTMLElement>(".tarjeta");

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

  function manejarTecladoGaleria(evento: KeyboardEvent): void {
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

  async function iniciarAplicacion(): Promise<void> {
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
    } catch (error: unknown) {
      huboError = true;
      console.error("No se pudo cargar la galeria de peliculas:", error);
      estado.cargando = false;
      renderizador.mostrarErrorCarga(textosInterfaz[estado.idiomaActual].errorCarga);
      renderizador.renderizarFavoritos();
      refs.mensajeEstado.textContent = textosInterfaz[estado.idiomaActual].errorEstado;
    } finally {
      renderizador.mostrarSpinner(false);
      if (!huboError) {
        renderizador.actualizarInterfaz();
      }
    }
  }

  refs.buscadorPeliculas.addEventListener("input", (evento: Event) => {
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

  refs.modalDetalles.addEventListener("click", (evento: MouseEvent) => {
    const target = evento.target;

    if (!(target instanceof Element)) {
      return;
    }

    if (target.matches("[data-cerrar-modal]")) {
      renderizador.cerrarModal();
    }
  });

  document.addEventListener("keydown", (evento: KeyboardEvent) => {
    if (evento.key === "Escape" && refs.modalDetalles.classList.contains("modal--abierto")) {
      renderizador.cerrarModal();
    }
  });

  renderizador.actualizarInterfaz();
  void iniciarAplicacion();
});
