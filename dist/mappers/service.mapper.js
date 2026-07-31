import { mapearCatalogoPeliculas } from "./movie.mapper.js";
function mapearResena(dto) {
    return {
        peliculaId: dto.peliculaId,
        autor: dto.autor,
        texto: dto.texto
    };
}
export function mapearServiciosIniciales(dto) {
    return {
        peliculas: mapearCatalogoPeliculas(dto.peliculas),
        resenas: dto.resenas.map(mapearResena),
        anuncios: [...dto.anuncios]
    };
}
//# sourceMappingURL=service.mapper.js.map