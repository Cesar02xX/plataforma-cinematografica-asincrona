export const peliculas = [
    {
        id: 1,
        poster: "assets/img/interestelar.jpg",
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
        poster: "assets/img/inception.jpg",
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
        poster: "assets/img/avatar.jpg",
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
        poster: "assets/img/gladiador.jpg",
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
        poster: "assets/img/matrix.jpg",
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
        poster: "assets/img/batman.jpg",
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
export const textosInterfaz = {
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
        genero: "Genero",
        director: "Director",
        duracion: "Duracion"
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
//# sourceMappingURL=data.js.map