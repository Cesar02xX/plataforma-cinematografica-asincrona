export function normalizarTexto(texto) {
    return String(texto)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}
export function obtenerTextosPelicula(pelicula, idiomaActual) {
    return pelicula.textos[idiomaActual];
}
export function crearContadorFavoritos() {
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
export function filtrarPeliculasPorTexto(peliculas, terminoBusqueda, idiomaActual) {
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
export function obtenerPeliculasFavoritas(peliculas, favoritos) {
    return peliculas.filter((pelicula) => favoritos.has(pelicula.id));
}
export function buscarPeliculaPorId(peliculas, id) {
    return peliculas.find((pelicula) => pelicula.id === Number(id));
}
export function obtenerGeneroReconocido(peliculas, terminoBusqueda, idiomaActual) {
    const busquedaNormalizada = normalizarTexto(terminoBusqueda.trim());
    if (!busquedaNormalizada) {
        return null;
    }
    const generos = new Set();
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
//# sourceMappingURL=movies.js.map