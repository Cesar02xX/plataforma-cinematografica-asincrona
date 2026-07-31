import { peliculas } from "../data.js";
import { mapearServiciosIniciales } from "../mappers/service.mapper.js";
const resenasSimuladas = [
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
const anunciosSimulados = [
    "Estreno exclusivo este fin de semana.",
    "Maraton de ciencia ficcion en pantalla grande."
];
function simularServicio(nombre, datos, { puedeFallar = false, demora = 550 } = {}) {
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
export function obtenerCatalogoPeliculas() {
    return simularServicio("Catalogo de peliculas", peliculas, { puedeFallar: false, demora: 450 });
}
export function obtenerResenas() {
    return simularServicio("Resenas", resenasSimuladas, { puedeFallar: true, demora: 700 });
}
export function obtenerAnuncios() {
    return simularServicio("Anuncios", anunciosSimulados, { puedeFallar: true, demora: 650 });
}
export async function cargarServiciosIniciales() {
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
    const dto = {
        peliculas: catalogo.status === "fulfilled" ? catalogo.value : [],
        resenas: resenas.status === "fulfilled" ? resenas.value : [],
        anuncios: anuncios.status === "fulfilled" ? anuncios.value : []
    };
    return mapearServiciosIniciales(dto);
}
//# sourceMappingURL=movie.services.js.map