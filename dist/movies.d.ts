import type { Idioma } from "./entities/language.js";
import type { Pelicula } from "./entities/movie.entity.js";
import type { TextosPelicula } from "./entities/movie-text.js";
export declare function normalizarTexto(texto: string): string;
export declare function obtenerTextosPelicula(pelicula: Pelicula, idiomaActual: Idioma): TextosPelicula;
export declare function crearContadorFavoritos(): {
    incrementar: () => number;
    disminuir: () => number;
    obtenerCantidad: () => number;
};
export declare function filtrarPeliculasPorTexto(peliculas: Pelicula[], terminoBusqueda: string, idiomaActual: Idioma): Pelicula[];
export declare function obtenerPeliculasFavoritas(peliculas: Pelicula[], favoritos: Set<number>): Pelicula[];
export declare function buscarPeliculaPorId(peliculas: Pelicula[], id: string | number | null | undefined): Pelicula | undefined;
export declare function obtenerGeneroReconocido(peliculas: Pelicula[], terminoBusqueda: string, idiomaActual: Idioma): string | null;
//# sourceMappingURL=movies.d.ts.map