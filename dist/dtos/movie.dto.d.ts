import type { TextosPeliculaPorIdioma } from "../entities/movie-text.js";
export interface PeliculaDto {
    id: number;
    poster: string;
    anio: number;
    duracion: string;
    textos: TextosPeliculaPorIdioma;
}
export type CatalogoPeliculasDto = PeliculaDto[];
//# sourceMappingURL=movie.dto.d.ts.map