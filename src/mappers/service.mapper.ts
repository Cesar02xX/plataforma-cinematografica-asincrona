import type { ServiciosInicialesDto } from "../dtos/service.dto.js";
import type { ServiciosIniciales } from "../entities/initial-services.js";
import type { Resena } from "../entities/review.js";
import { mapearCatalogoPeliculas } from "./movie.mapper.js";

function mapearResena(dto: { peliculaId: number; autor: string; texto: string }): Resena {
  return {
    peliculaId: dto.peliculaId,
    autor: dto.autor,
    texto: dto.texto
  };
}

export function mapearServiciosIniciales(dto: ServiciosInicialesDto): ServiciosIniciales {
  return {
    peliculas: mapearCatalogoPeliculas(dto.peliculas),
    resenas: dto.resenas.map(mapearResena),
    anuncios: [...dto.anuncios]
  };
}

