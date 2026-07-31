import type { CatalogoPeliculasDto } from "./movie.dto.js";
export interface ResenaDto {
    peliculaId: number;
    autor: string;
    texto: string;
}
export type AnuncioDto = string;
export interface ServiciosInicialesDto {
    peliculas: CatalogoPeliculasDto;
    resenas: ResenaDto[];
    anuncios: AnuncioDto[];
}
//# sourceMappingURL=service.dto.d.ts.map