import { peliculas } from "../data.js";
import type { Pelicula } from "../entities/movie.entity.js";
import type { ServiciosIniciales } from "../entities/initial-services.js";
import type { ResenaDto, ServiciosInicialesDto } from "../dtos/service.dto.js";
import { mapearServiciosIniciales } from "../mappers/service.mapper.js";

const resenasSimuladas: ResenaDto[] = [
  {
    peliculaId: 1,
    autor: "Ana",
    texto: "Una obra espacial muy emotiva."
  },
  {
    peliculaId: 6,
    autor: "Luis",
    texto: "El mejor cierre de trilogia del universo Nolan."
  }
];

const anunciosSimulados: string[] = [
  "Estreno exclusivo este fin de semana.",
  "Maraton de ciencia ficcion en pantalla grande."
];

function simularServicio<T>(
  nombre: string,
  datos: T,
  { puedeFallar = false, demora = 550 }: { puedeFallar?: boolean; demora?: number } = {}
): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (puedeFallar && Math.random() < 0.5) {
        reject(new Error(`${nombre} no estuvo disponible`));
        return;
      }

      resolve(datos);
    }, demora);
  });
}

export function obtenerCatalogoPeliculas(): Promise<Pelicula[]> {
  return simularServicio("Catalogo de peliculas", peliculas, { puedeFallar: false, demora: 450 });
}

export function obtenerResenas(): Promise<ResenaDto[]> {
  return simularServicio("Resenas", resenasSimuladas, { puedeFallar: true, demora: 700 });
}

export function obtenerAnuncios(): Promise<string[]> {
  return simularServicio("Anuncios", anunciosSimulados, { puedeFallar: true, demora: 650 });
}

export async function cargarServiciosIniciales(): Promise<ServiciosIniciales> {
  const resultados = await Promise.allSettled([
    obtenerCatalogoPeliculas(),
    obtenerResenas(),
    obtenerAnuncios()
  ]);

  const [catalogo, resenas, anuncios] = resultados;

  if (resenas.status === "rejected") {
    console.warn("Resenas no disponibles:", resenas.reason);
  }

  if (anuncios.status === "rejected") {
    console.warn("Anuncios no disponibles:", anuncios.reason);
  }

  const dto: ServiciosInicialesDto = {
    peliculas: catalogo.status === "fulfilled" ? catalogo.value : [],
    resenas: resenas.status === "fulfilled" ? resenas.value : [],
    anuncios: anuncios.status === "fulfilled" ? anuncios.value : []
  };

  return mapearServiciosIniciales(dto);
}



