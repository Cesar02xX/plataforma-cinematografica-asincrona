"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const peliculas = [
    {
      id: 1,
      poster: "img/interestelar.jpg",
      anio: 2014,
      duracion: "2h 49min",
      textos: {
        es: {
          titulo: "Interestelar",
          genero: "Ciencia ficcion",
          director: "Christopher Nolan",
          descripcion: "Un grupo de exploradores viaja a traves de un agujero de gusano para buscar un nuevo hogar para la humanidad."
        },
        en: {
          titulo: "Interstellar",
          genero: "Science fiction",
          director: "Christopher Nolan",
          descripcion: "A group of explorers travels through a wormhole to search for a new home for humanity."
        }
      }
    },
    {
      id: 2,
      poster: "img/inception.jpg",
      anio: 2010,
      duracion: "2h 28min",
      textos: {
        es: {
          titulo: "Inception",
          genero: "Suspenso",
          director: "Christopher Nolan",
          descripcion: "Un ladron experto en entrar a los suenos recibe la mision de implantar una idea en la mente de un empresario."
        },
        en: {
          titulo: "Inception",
          genero: "Thriller",
          director: "Christopher Nolan",
          descripcion: "A thief skilled at entering dreams is given the mission of planting an idea in a businessman's mind."
        }
      }
    },
    {
      id: 3,
      poster: "img/avatar.jpg",
      anio: 2009,
      duracion: "2h 42min",
      textos: {
        es: {
          titulo: "Avatar",
          genero: "Aventura",
          director: "James Cameron",
          descripcion: "En Pandora, un exmarine descubre una civilizacion extraordinaria y debe decidir de que lado estara."
        },
        en: {
          titulo: "Avatar",
          genero: "Adventure",
          director: "James Cameron",
          descripcion: "On Pandora, a former marine discovers an extraordinary civilization and must decide which side he will stand with."
        }
      }
    },
    {
      id: 4,
      poster: "img/gladiador.jpg",
      anio: 2000,
      duracion: "2h 35min",
      textos: {
        es: {
          titulo: "Gladiador",
          genero: "Drama historico",
          director: "Ridley Scott",
          descripcion: "Un general romano traicionado busca justicia en la arena como gladiador mientras desafia al nuevo emperador."
        },
        en: {
          titulo: "Gladiator",
          genero: "Historical drama",
          director: "Ridley Scott",
          descripcion: "A betrayed Roman general seeks justice in the arena as a gladiator while challenging the new emperor."
        }
      }
    },
    {
      id: 5,
      poster: "img/matrix.jpg",
      anio: 1999,
      duracion: "2h 16min",
      textos: {
        es: {
          titulo: "Matrix",
          genero: "Ciencia ficcion",
          director: "Lana Wachowski y Lilly Wachowski",
          descripcion: "Un programador descubre que la realidad es una simulacion y se une a una rebelion contra las maquinas."
        },
        en: {
          titulo: "The Matrix",
          genero: "Science fiction",
          director: "Lana Wachowski and Lilly Wachowski",
          descripcion: "A programmer discovers that reality is a simulation and joins a rebellion against the machines."
        }
      }
    },
    {
      id: 6,
      poster: "img/batman.jpg",
      anio: 2008,
      duracion: "2h 32min",
      textos: {
        es: {
          titulo: "Batman: El caballero de la noche",
          genero: "Accion",
          director: "Christopher Nolan",
          descripcion: "Batman enfrenta al Joker, un criminal que pone a prueba los limites morales de Gotham y de sus heroes."
        },
        en: {
          titulo: "Batman: The Dark Knight",
          genero: "Action",
          director: "Christopher Nolan",
          descripcion: "Batman faces the Joker, a criminal who tests the moral limits of Gotham and its heroes."
        }
      }
    }
  ];

  const textosInterfaz = {
    es: {
      lang: "es",
      documentTitle: "Laboratorio 2 | Ecosistema Cinematografico",
      tituloPrincipal: "Pagina de peliculas",
      favoritosLabel: "Favoritos de la sesion",
      favoritosTexto: "peliculas marcadas",
      verFavoritos: "Ver favoritas",
      favoritasEtiqueta: "Favoritas",
      favoritasTitulo: "Peliculas favoritas",
      buscadorLabel: "Buscar pelicula",
      buscadorPlaceholder: "Escribe titulo, genero o director",
      limpiarBusqueda: "Limpiar busqueda",
      spinnerTexto: "Cargando peliculas desde el servidor simulado...",
      cargandoAria: "Cargando peliculas",
      galeriaAria: "Galeria de peliculas",
      favoritasSeccionAria: "Peliculas favoritas",
      favoritasGaleriaAria: "Galeria de peliculas favoritas",
      controlesAria: "Controles de busqueda e idioma",
      idiomaAria: "Cambiar idioma",
      preparando: "Preparando catalogo...",
      solicitando: "Solicitando peliculas...",
      disponibles: (cantidad) => `${cantidad} peliculas disponibles`,
      resultados: (cantidad) => `${cantidad} peliculas encontradas`,
      sinResultados: "No se encontraron peliculas con esa busqueda.",
      sinFavoritas: "Todavia no marcaste peliculas favoritas.",
      sinFavoritasBusqueda: "No hay favoritas que coincidan con esa busqueda.",
      errorCarga: "Ocurrio un error al cargar las peliculas. Intenta nuevamente.",
      errorEstado: "Error al cargar la galeria",
      verDetalles: "Ver detalles",
      posterDe: (titulo) => `Poster de ${titulo}`,
      posterNoDisponible: (titulo) => `Poster no disponible: ${titulo}`,
      marcarFavorita: (titulo) => `Marcar ${titulo} como favorita`,
      quitarFavorita: (titulo) => `Quitar ${titulo} de favoritas`,
      cerrarDetalles: "Cerrar detalles",
      resumen: "Resumen",
      anio: "Año",
      genero: "Género",
      director: "Director",
      duracion: "Duración"
    },
    en: {
      lang: "en",
      documentTitle: "Lab 2 | Cinematic Ecosystem",
      tituloPrincipal: "Movie page",
      favoritosLabel: "Session favorites",
      favoritosTexto: "marked movies",
      verFavoritos: "View favorites",
      favoritasEtiqueta: "Favorites",
      favoritasTitulo: "Favorite movies",
      buscadorLabel: "Search movie",
      buscadorPlaceholder: "Type title, genre, or director",
      limpiarBusqueda: "Clear search",
      spinnerTexto: "Loading movies from the simulated server...",
      cargandoAria: "Loading movies",
      galeriaAria: "Movie gallery",
      favoritasSeccionAria: "Favorite movies",
      favoritasGaleriaAria: "Favorite movies gallery",
      controlesAria: "Search and language controls",
      idiomaAria: "Change language",
      preparando: "Preparing catalog...",
      solicitando: "Requesting movies...",
      disponibles: (cantidad) => `${cantidad} movies available`,
      resultados: (cantidad) => `${cantidad} movies found`,
      sinResultados: "No movies matched that search.",
      sinFavoritas: "You have not marked any favorite movies yet.",
      sinFavoritasBusqueda: "No favorites matched that search.",
      errorCarga: "An error occurred while loading the movies. Please try again.",
      errorEstado: "Gallery loading error",
      verDetalles: "View details",
      posterDe: (titulo) => `Poster for ${titulo}`,
      posterNoDisponible: (titulo) => `Poster unavailable: ${titulo}`,
      marcarFavorita: (titulo) => `Mark ${titulo} as favorite`,
      quitarFavorita: (titulo) => `Remove ${titulo} from favorites`,
      cerrarDetalles: "Close details",
      resumen: "Summary",
      anio: "Year",
      genero: "Genre",
      director: "Director",
      duracion: "Duration"
    }
  };

  const galeriaPeliculas = document.querySelector("#galeriaPeliculas");
  const galeriaFavoritos = document.querySelector("#galeriaFavoritos");
  const spinnerCarga = document.querySelector("#spinnerCarga");
  const spinnerTexto = document.querySelector("#spinnerTexto");
  const mensajeEstado = document.querySelector("#mensajeEstado");
  const totalFavoritos = document.querySelector("#totalFavoritos");
  const favoritosTexto = document.querySelector("#favoritosTexto");
  const favoritosLabel = document.querySelector("#favoritosLabel");
  const botonVerFavoritos = document.querySelector("#botonVerFavoritos");
  const seccionFavoritos = document.querySelector("#seccionFavoritos");
  const favoritosSeccionEtiqueta = document.querySelector("#favoritosSeccionEtiqueta");
  const favoritosTitulo = document.querySelector("#favoritosTitulo");
  const modalDetalles = document.querySelector("#modalDetalles");
  const modalCuerpo = document.querySelector("#modalCuerpo");
  const cerrarModalBoton = document.querySelector("#cerrarModal");
  const tituloPrincipal = document.querySelector("#tituloPrincipal");
  const buscadorPeliculas = document.querySelector("#buscadorPeliculas");
  const buscadorLabel = document.querySelector("#buscadorLabel");
  const limpiarBusqueda = document.querySelector("#limpiarBusqueda");
  const controles = document.querySelector(".controles");
  const selectorIdioma = document.querySelector(".selector-idioma");
  const botonesIdioma = document.querySelectorAll("[data-idioma]");

  const favoritos = new Set();
  const contadorFavoritos = crearContadorFavoritos();
  let peliculasCargadas = [];
  let idiomaActual = "es";
  let terminoBusqueda = "";
  let peliculaModalActiva = null;

  function crearContadorFavoritos() {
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

  function obtenerPeliculas() {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(peliculas);
      }, 2000);
    });
  }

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

  function obtenerTextosPelicula(pelicula) {
    return pelicula.textos[idiomaActual];
  }

  function obtenerTextosInterfaz() {
    return textosInterfaz[idiomaActual];
  }

  function normalizarTexto(texto) {
    return texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function filtrarListaPeliculas(listaPeliculas) {
    const busquedaNormalizada = normalizarTexto(terminoBusqueda.trim());

    if (!busquedaNormalizada) {
      return listaPeliculas;
    }

    return listaPeliculas.filter((pelicula) => {
      const textos = obtenerTextosPelicula(pelicula);
      const contenidoBuscable = [
        textos.titulo,
        textos.genero,
        textos.director,
        String(pelicula.anio)
      ].join(" ");

      return normalizarTexto(contenidoBuscable).includes(busquedaNormalizada);
    });
  }

  function filtrarPeliculas() {
    return filtrarListaPeliculas(peliculasCargadas);
  }

  function obtenerPeliculasFavoritas() {
    return peliculasCargadas.filter((pelicula) => favoritos.has(pelicula.id));
  }

  function crearPoster(pelicula, claseImagen, claseRespaldo) {
    const textos = obtenerTextosInterfaz();
    const textosPelicula = obtenerTextosPelicula(pelicula);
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
    const textosPelicula = obtenerTextosPelicula(pelicula);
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
    const esFavorita = favoritos.has(pelicula.id);

    botonDetalles.type = "button";
    botonDetalles.dataset.accion = "detalles";
    botonFavorito.type = "button";
    botonFavorito.dataset.accion = "favorito";
    botonFavorito.setAttribute("aria-pressed", String(esFavorita));

    if (esFavorita) {
      botonFavorito.classList.add("boton--favorito-activo");
      botonFavorito.textContent = "\u2605";
      botonFavorito.setAttribute("aria-label", textos.quitarFavorita(textosPelicula.titulo));
    } else {
      botonFavorito.setAttribute("aria-label", textos.marcarFavorita(textosPelicula.titulo));
    }

    meta.append(anio, separador, genero);
    acciones.append(botonDetalles, botonFavorito);
    contenido.append(titulo, meta, acciones);
    tarjeta.append(poster, contenido);

    return tarjeta;
  }

  function renderizarPeliculas(listaPeliculas, contenedor = galeriaPeliculas, mensajeVacio) {
    const textos = obtenerTextosInterfaz();
    const fragmento = document.createDocumentFragment();
    contenedor.textContent = "";

    if (listaPeliculas.length === 0) {
      contenedor.append(crearElemento("p", ["mensaje-vacio"], mensajeVacio || textos.sinResultados));
      return;
    }

    listaPeliculas.forEach((pelicula) => {
      fragmento.append(crearTarjetaPelicula(pelicula));
    });

    contenedor.append(fragmento);
  }

  function renderizarFavoritos() {
    const textos = obtenerTextosInterfaz();
    const mensajeVacio = terminoBusqueda.trim() ? textos.sinFavoritasBusqueda : textos.sinFavoritas;
    renderizarPeliculas(filtrarListaPeliculas(obtenerPeliculasFavoritas()), galeriaFavoritos, mensajeVacio);
  }

  function renderizarGalerias() {
    renderizarPeliculas(filtrarPeliculas(), galeriaPeliculas);
    renderizarFavoritos();
  }

  function buscarPeliculaPorId(id) {
    return peliculas.find((pelicula) => pelicula.id === Number(id));
  }

  function mostrarDetalles(pelicula) {
    const textos = obtenerTextosInterfaz();
    const textosPelicula = obtenerTextosPelicula(pelicula);
    peliculaModalActiva = pelicula;
    modalCuerpo.textContent = "";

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
    modalCuerpo.append(posterMarco, info);

    modalDetalles.classList.add("modal--abierto");
    modalDetalles.setAttribute("aria-hidden", "false");
    cerrarModalBoton.focus();
  }

  function cerrarModal() {
    peliculaModalActiva = null;
    modalDetalles.classList.remove("modal--abierto");
    modalDetalles.setAttribute("aria-hidden", "true");
  }

  function actualizarContadorVisual() {
    totalFavoritos.textContent = String(contadorFavoritos.obtenerCantidad());
  }

  function actualizarEstadoResultados(cantidad) {
    const textos = obtenerTextosInterfaz();

    if (terminoBusqueda.trim()) {
      mensajeEstado.textContent = textos.resultados(cantidad);
      return;
    }

    mensajeEstado.textContent = textos.disponibles(cantidad);
  }

  function actualizarInterfaz() {
    const textos = obtenerTextosInterfaz();
    const peliculasFiltradas = filtrarPeliculas();

    document.documentElement.lang = textos.lang;
    document.title = textos.documentTitle;
    tituloPrincipal.textContent = textos.tituloPrincipal;
    favoritosLabel.textContent = textos.favoritosLabel;
    favoritosTexto.textContent = textos.favoritosTexto;
    botonVerFavoritos.textContent = textos.verFavoritos;
    favoritosSeccionEtiqueta.textContent = textos.favoritasEtiqueta;
    favoritosTitulo.textContent = textos.favoritasTitulo;
    buscadorLabel.textContent = textos.buscadorLabel;
    buscadorPeliculas.placeholder = textos.buscadorPlaceholder;
    limpiarBusqueda.setAttribute("aria-label", textos.limpiarBusqueda);
    spinnerTexto.textContent = textos.spinnerTexto;
    spinnerCarga.setAttribute("aria-label", textos.cargandoAria);
    galeriaPeliculas.setAttribute("aria-label", textos.galeriaAria);
    seccionFavoritos.setAttribute("aria-label", textos.favoritasSeccionAria);
    galeriaFavoritos.setAttribute("aria-label", textos.favoritasGaleriaAria);
    controles.setAttribute("aria-label", textos.controlesAria);
    selectorIdioma.setAttribute("aria-label", textos.idiomaAria);
    cerrarModalBoton.setAttribute("aria-label", textos.cerrarDetalles);

    botonesIdioma.forEach((boton) => {
      const estaActivo = boton.dataset.idioma === idiomaActual;
      boton.classList.toggle("boton-idioma--activo", estaActivo);
      boton.setAttribute("aria-pressed", String(estaActivo));
    });

    if (peliculasCargadas.length > 0 && !spinnerCarga.classList.contains("oculto")) {
      mensajeEstado.textContent = textos.solicitando;
      return;
    }

    if (peliculasCargadas.length > 0) {
      renderizarGalerias();
      actualizarEstadoResultados(peliculasFiltradas.length);

      if (peliculaModalActiva && modalDetalles.classList.contains("modal--abierto")) {
        mostrarDetalles(peliculaModalActiva);
      }
    } else {
      mensajeEstado.textContent = textos.preparando;
    }
  }

  function alternarFavorito(pelicula, boton) {
    const textos = obtenerTextosInterfaz();
    const textosPelicula = obtenerTextosPelicula(pelicula);

    if (favoritos.has(pelicula.id)) {
      favoritos.delete(pelicula.id);
      contadorFavoritos.disminuir();
      boton.classList.remove("boton--favorito-activo");
      boton.textContent = "\u2606";
      boton.setAttribute("aria-pressed", "false");
      boton.setAttribute("aria-label", textos.marcarFavorita(textosPelicula.titulo));
    } else {
      favoritos.add(pelicula.id);
      contadorFavoritos.incrementar();
      boton.classList.add("boton--favorito-activo");
      boton.textContent = "\u2605";
      boton.setAttribute("aria-pressed", "true");
      boton.setAttribute("aria-label", textos.quitarFavorita(textosPelicula.titulo));
    }

    actualizarContadorVisual();
    renderizarGalerias();
  }

  function manejarClickGaleria(evento) {
    const botonAccion = evento.target.closest("[data-accion]");
    const tarjeta = evento.target.closest(".tarjeta");

    if (!tarjeta) {
      return;
    }

    const pelicula = buscarPeliculaPorId(tarjeta.dataset.id);

    if (!pelicula) {
      return;
    }

    if (botonAccion?.dataset.accion === "favorito") {
      alternarFavorito(pelicula, botonAccion);
      return;
    }

    mostrarDetalles(pelicula);
  }

  function manejarTecladoGaleria(evento) {
    if (evento.key !== "Enter" && evento.key !== " ") {
      return;
    }

    if (!evento.target.classList.contains("tarjeta")) {
      return;
    }

    evento.preventDefault();
    const pelicula = buscarPeliculaPorId(evento.target.dataset.id);
    mostrarDetalles(pelicula);
  }

  async function iniciarAplicacion() {
    try {
      const textos = obtenerTextosInterfaz();
      spinnerCarga.classList.remove("oculto");
      galeriaPeliculas.classList.add("galeria--oculta");
      mensajeEstado.textContent = textos.solicitando;

      peliculasCargadas = await obtenerPeliculas();
      const peliculasFiltradas = filtrarPeliculas();
      renderizarGalerias();
      actualizarEstadoResultados(peliculasFiltradas.length);
    } catch (error) {
      const textos = obtenerTextosInterfaz();
      console.error("No se pudo cargar la galeria de peliculas:", error);
      galeriaPeliculas.textContent = "";
      galeriaPeliculas.append(
        crearElemento("p", ["mensaje-error"], textos.errorCarga)
      );
      renderizarFavoritos();
      mensajeEstado.textContent = textos.errorEstado;
    } finally {
      spinnerCarga.classList.add("oculto");
      galeriaPeliculas.classList.remove("galeria--oculta");
    }
  }

  buscadorPeliculas.addEventListener("input", (evento) => {
    terminoBusqueda = evento.target.value;
    const peliculasFiltradas = filtrarPeliculas();
    renderizarGalerias();
    actualizarEstadoResultados(peliculasFiltradas.length);
  });

  limpiarBusqueda.addEventListener("click", () => {
    terminoBusqueda = "";
    buscadorPeliculas.value = "";
    const peliculasFiltradas = filtrarPeliculas();
    renderizarGalerias();
    actualizarEstadoResultados(peliculasFiltradas.length);
    buscadorPeliculas.focus();
  });

  botonesIdioma.forEach((boton) => {
    boton.addEventListener("click", () => {
      idiomaActual = boton.dataset.idioma;
      actualizarInterfaz();
    });
  });

  galeriaPeliculas.addEventListener("click", manejarClickGaleria);
  galeriaFavoritos.addEventListener("click", manejarClickGaleria);
  galeriaPeliculas.addEventListener("keydown", manejarTecladoGaleria);
  galeriaFavoritos.addEventListener("keydown", manejarTecladoGaleria);
  cerrarModalBoton.addEventListener("click", cerrarModal);

  modalDetalles.addEventListener("click", (evento) => {
    if (evento.target.matches("[data-cerrar-modal]")) {
      cerrarModal();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && modalDetalles.classList.contains("modal--abierto")) {
      cerrarModal();
    }
  });

  actualizarInterfaz();
  iniciarAplicacion();
});
