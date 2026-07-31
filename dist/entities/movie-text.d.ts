import type { Idioma } from "./language.js";
export interface TextosPelicula {
    titulo: string;
    genero: string;
    director: string;
    descripcion: string;
}
export type TextosPeliculaPorIdioma = Record<Idioma, TextosPelicula>;
//# sourceMappingURL=movie-text.d.ts.map