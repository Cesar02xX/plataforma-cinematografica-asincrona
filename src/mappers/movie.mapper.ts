import type { CatalogoPeliculasDto, PeliculaDto } from "../dtos/movie.dto.js";
import type { Pelicula } from "../entities/movie.entity.js";

export function mapearPelicula(dto: PeliculaDto): Pelicula {
  return {
    id: dto.id,
    poster: dto.poster,
    anio: dto.anio,
    duracion: dto.duracion,
    textos: {
      es: {
        titulo: dto.textos.es.titulo,
        genero: dto.textos.es.genero,
        director: dto.textos.es.director,
        descripcion: dto.textos.es.descripcion
      },
      en: {
        titulo: dto.textos.en.titulo,
        genero: dto.textos.en.genero,
        director: dto.textos.en.director,
        descripcion: dto.textos.en.descripcion
      }
    }
  };
}

export function mapearCatalogoPeliculas(dto: CatalogoPeliculasDto): Pelicula[] {
  return dto.map(mapearPelicula);
}

