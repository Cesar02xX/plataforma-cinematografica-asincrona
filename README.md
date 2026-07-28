# Laboratorio 2: Ecosistema de Renderizado Cinematografico Dinamico

Proyecto web creado con HTML, CSS y JavaScript puro. No utiliza frameworks ni librerias externas.

## Como abrir el proyecto

1. Abre la carpeta `laboratorio-peliculas` en Visual Studio Code.
2. Abre el archivo `index.html` en Chrome o Edge.
3. Usa las herramientas del navegador para revisar que no existan errores de consola.

Tambien puedes abrir `index.html` directamente desde el explorador de archivos.

## Estructura de carpetas

```text
laboratorio-peliculas/
|
|-- index.html
|-- README.md
|-- css/
|   |-- estilos.css
|-- js/
|   |-- app.js
|-- img/
|   |-- interestelar.jpg
|   |-- inception.jpg
|   |-- avatar.jpg
|   |-- gladiador.jpg
|   |-- matrix.jpg
|   |-- batman.jpg
```

## Imagenes

Coloca los posters dentro de la carpeta `img` con estos nombres exactos:

```text
interestelar.jpg
inception.jpg
avatar.jpg
gladiador.jpg
matrix.jpg
batman.jpg
```

El arreglo de peliculas usa rutas como `img/interestelar.jpg`. Si una imagen no existe, JavaScript reemplaza el poster por un bloque visual de respaldo para evitar que la interfaz se rompa.

## Inyeccion dinamica del DOM

Las tarjetas no estan escritas manualmente en `index.html`. La funcion `crearTarjetaPelicula(pelicula)` construye cada tarjeta usando `document.createElement`, agrega clases con `classList`, asigna `data-id` y retorna el nodo completo.

La funcion `renderizarPeliculas(peliculas)` recorre el arreglo, agrega cada tarjeta a un `DocumentFragment` y luego inserta el fragmento una sola vez en la galeria. Esto reduce modificaciones repetidas del DOM y evita reflows innecesarios.

## Delegacion de eventos

La galeria usa un solo `addEventListener("click")` en el contenedor `#galeriaPeliculas`. Con `event.target.closest()` se detecta si el usuario hizo clic en una tarjeta, en el boton de detalles o en el boton de favorito.

Cuando se selecciona una pelicula, se abre un modal con poster, titulo, anio, genero, director, duracion y descripcion. El modal se cierra con el boton de cerrar, clic fuera del contenido o la tecla `Escape`.

## Busqueda y traduccion

El campo de busqueda filtra las peliculas por titulo, genero, director o anio. El filtrado vuelve a renderizar la galeria sin perder los favoritos marcados.

Los botones `ES` y `EN` cambian el idioma de la interfaz y de los datos de cada pelicula. Tambien actualizan los textos del modal si esta abierto.

## Clausura del contador

La funcion `crearContadorFavoritos()` crea una variable privada llamada `cantidad`. Esa variable solo puede cambiar mediante los metodos `incrementar()`, `disminuir()` y `obtenerCantidad()` que retorna la clausura.

El contador aumenta al marcar una pelicula como favorita y disminuye al quitarla. Un `Set` controla los identificadores favoritos para evitar que una misma pelicula incremente el contador varias veces.

## Promesa con setTimeout

La funcion `obtenerPeliculas()` simula una peticion a servidor con una `Promise` y `setTimeout` de 2 segundos. La funcion `iniciarAplicacion()` usa `async/await` con `try`, `catch` y `finally`:

1. Muestra el spinner.
2. Oculta temporalmente la galeria.
3. Espera la promesa simulada.
4. Renderiza las peliculas.
5. Oculta el spinner.
6. Muestra la galeria final.

Si ocurre un error, se muestra un mensaje en la interfaz y tambien se registra el problema en la consola.

## Como demostrar la clausura al docente

1. Abre la pagina en el navegador.
2. Marca una o varias peliculas como favoritas.
3. Observa que el contador de la interfaz cambia correctamente.
4. Abre la consola del navegador.
5. Intenta escribir `cantidad` o `window.cantidad`.
6. Veras que `cantidad` no esta disponible globalmente porque vive dentro de la clausura de `crearContadorFavoritos()`.

Tambien puedes revisar `js/app.js` y explicar que la variable privada no se declara en `window`, sino dentro de la funcion que retorna los metodos controlados.
