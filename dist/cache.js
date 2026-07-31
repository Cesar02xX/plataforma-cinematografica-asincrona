import { normalizarTexto } from "./movies.js";
export function crearFiltroPeliculas(peliculas) {
    const cache = Object.create(null);
    return {
        async filtrar(genero) {
            const clave = normalizarTexto(genero.trim());
            if (cache[clave]) {
                console.log("Datos obtenidos desde cache");
                return cache[clave];
            }
            console.log("Consultando servidor...");
            const resultado = await new Promise((resolve) => {
                setTimeout(() => {
                    const peliculasFiltradas = peliculas.filter((pelicula) => {
                        const generosDisponibles = Object.values(pelicula.textos).map((textos) => normalizarTexto(textos.genero));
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
//# sourceMappingURL=cache.js.map