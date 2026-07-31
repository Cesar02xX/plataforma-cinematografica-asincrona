import type { Idioma } from "./language.js";
import type { Pelicula } from "./movie.entity.js";
import type { Resena } from "./review.js";
export interface EstadoAplicacion {
    peliculasCargadas: Pelicula[];
    peliculasVisibles: Pelicula[];
    idiomaActual: Idioma;
    terminoBusqueda: string;
    peliculaModalActiva: Pelicula | null;
    favoritos: Set<number>;
    contadorFavoritos: {
        incrementar: () => number;
        disminuir: () => number;
        obtenerCantidad: () => number;
    };
    cargando: boolean;
    resenas: Resena[];
    anuncios: string[];
}
//# sourceMappingURL=app-state.d.ts.map