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
  peliculas: Pelicula[],
  terminoBusqueda: string,
  idiomaActual: Idioma
): Pelicula[] {
  const busquedaNormalizada = normalizarTexto(terminoBusqueda.trim());

  if (!busquedaNormalizada) {
    return peliculas;
  }

  return peliculas.filter((pelicula) => {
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
  peliculas: Pelicula[],
  favoritos: Set<number>
): Pelicula[] {
  return peliculas.filter((pelicula) => favoritos.has(pelicula.id));
}

export function buscarPeliculaPorId(
  peliculas: Pelicula[],
  id: string | number | null | undefined
): Pelicula | undefined {
  return peliculas.find((pelicula) => pelicula.id === Number(id));
}

export function obtenerGeneroReconocido(
  peliculas: Pelicula[],
  terminoBusqueda: string,
  idiomaActual: Idioma
): string | null {
  const busquedaNormalizada = normalizarTexto(terminoBusqueda.trim());

  if (!busquedaNormalizada) {
    return null;
  }

  const generos = new Set<string>();

  peliculas.forEach((pelicula) => {
    generos.add(obtenerTextosPelicula(pelicula, idiomaActual).genero);
  });

  for (const genero of generos) {
    if (normalizarTexto(genero) === busquedaNormalizada) {
      return genero;
    }
  }

  return null;
}


