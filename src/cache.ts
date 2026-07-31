import type { Pelicula } from "./entities/movie.entity.js";
import { normalizarTexto } from "./movies.js";

export function crearFiltroPeliculas(peliculas: Pelicula[]) {
  const cache: Record<string, Pelicula[]> = Object.create(null);

  return {
    async filtrar(genero: string): Promise<Pelicula[]> {
      const clave = normalizarTexto(genero.trim());

      if (cache[clave]) {
        console.log("Datos obtenidos desde cache");
        return cache[clave];
      }

      console.log("Consultando servidor...");

      const resultado = await new Promise<Pelicula[]>((resolve) => {
        setTimeout(() => {
          const peliculasFiltradas = peliculas.filter((pelicula) => {
            const generosDisponibles = Object.values(pelicula.textos).map((textos) =>
              normalizarTexto(textos.genero)
            );

            return generosDisponibles.includes(clave);
          });

          resolve(peliculasFiltradas);
        }, 700);
      });

      cache[clave] = resultado;
      return resultado;
    }
  };
}



