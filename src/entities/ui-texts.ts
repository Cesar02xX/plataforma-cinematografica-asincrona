import type { Idioma } from "./language.js";

export interface TextosInterfaz {
  lang: Idioma;
  documentTitle: string;
  tituloPrincipal: string;
  favoritosLabel: string;
  favoritosTexto: string;
  verFavoritos: string;
  favoritasEtiqueta: string;
  favoritasTitulo: string;
  buscadorLabel: string;
  buscadorPlaceholder: string;
  limpiarBusqueda: string;
  spinnerTexto: string;
  cargandoAria: string;
  galeriaAria: string;
  favoritasSeccionAria: string;
  favoritasGaleriaAria: string;
  controlesAria: string;
  idiomaAria: string;
  preparando: string;
  solicitando: string;
  disponibles: (cantidad: number) => string;
  resultados: (cantidad: number) => string;
  sinResultados: string;
  sinFavoritas: string;
  sinFavoritasBusqueda: string;
  errorCarga: string;
  errorEstado: string;
  verDetalles: string;
  posterDe: (titulo: string) => string;
  posterNoDisponible: (titulo: string) => string;
  marcarFavorita: (titulo: string) => string;
  quitarFavorita: (titulo: string) => string;
  cerrarDetalles: string;
  resumen: string;
  anio: string;
  genero: string;
  director: string;
  duracion: string;
}

