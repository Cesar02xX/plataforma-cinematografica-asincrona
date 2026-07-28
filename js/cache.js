import { normalizarTexto, obtenerTextosPelicula } from "./movies.js";

export function crearFiltroPeliculas(peliculas) {
  // La clausura mantiene este objeto privado y evita exponer el cache al exterior.
  const cache = Object.create(null);

  return {
    async filtrar(genero) {
      const clave = normalizarTexto(genero.trim());

      if (cache[clave]) {
        console.log("Datos obtenidos desde caché");
        return cache[clave];
      }

      console.log("Consultando servidor...");

      // La promesa simulada representa la consulta asincrona que solo ocurre la primera vez.
      const resultado = await new Promise((resolve) => {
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
