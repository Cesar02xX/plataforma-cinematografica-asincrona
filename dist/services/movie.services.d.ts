import type { Pelicula } from "../entities/movie.entity.js";
import type { ServiciosIniciales } from "../entities/initial-services.js";
import type { ResenaDto } from "../dtos/service.dto.js";
export declare function obtenerCatalogoPeliculas(): Promise<Pelicula[]>;
export declare function obtenerResenas(): Promise<ResenaDto[]>;
export declare function obtenerAnuncios(): Promise<string[]>;
export declare function cargarServiciosIniciales(): Promise<ServiciosIniciales>;
//# sourceMappingURL=movie.services.d.ts.map