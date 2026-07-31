import type { EstadoAplicacion } from "./entities/app-state.js";
import type { Pelicula } from "./entities/movie.entity.js";
import type { ReferenciasDom } from "./entities/dom-refs.js";
import type { TextosInterfaz } from "./entities/ui-texts.js";
interface CrearRenderizadorArgs {
    document: Document;
    refs: ReferenciasDom;
    obtenerEstado: () => EstadoAplicacion;
    obtenerTextosInterfaz: () => TextosInterfaz;
}
export declare function crearRenderizador({ document, refs, obtenerEstado, obtenerTextosInterfaz }: CrearRenderizadorArgs): {
    crearElemento: <K extends keyof HTMLElementTagNameMap>(etiqueta: K, clases?: string[], texto?: string) => HTMLElementTagNameMap[K];
    renderizarPeliculas: (listaPeliculas: Pelicula[], contenedor?: HTMLElement, mensajeVacio?: string) => void;
    renderizarFavoritos: () => void;
    renderizarGalerias: (listaPeliculas?: Pelicula[]) => void;
    mostrarDetalles: (pelicula?: Pelicula | null) => void;
    cerrarModal: () => void;
    actualizarContadorVisual: () => void;
    actualizarEstadoResultados: (cantidad: number) => void;
    actualizarInterfaz: () => void;
    mostrarErrorCarga: (textoError: string) => void;
    mostrarSpinner: (visible: boolean) => void;
};
export {};
//# sourceMappingURL=renderer.d.ts.map