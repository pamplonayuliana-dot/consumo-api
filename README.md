# Taller Consumo de APIs JS

Este proyecto corresponde al taller de Programacion Web 2 sobre consumo de APIs usando JavaScript. La idea fue practicar `fetch`, promesas y `async/await` con tres ejercicios:

1. Galeria de imagenes con JSONPlaceholder.
2. Buscador de clima con OpenWeatherMap.
3. Pokedex con PokeAPI.

## Archivos creados

- `index.html`: contiene la estructura de la pagina y los formularios.
- `styles.css`: contiene los estilos de la pagina.
- `app.js`: contiene el codigo JavaScript que consume las APIs.

## Paso a paso realizado

### 1. Organizacion del proyecto

Primero revise el PDF del taller para saber que ejercicios habia que realizar. Despues cree tres archivos principales: `index.html`, `styles.css` y `app.js`.

En el HTML se organizaron tres secciones, una para cada ejercicio:

- Galeria de imagenes.
- Clima.
- Pokedex.

Tambien agregue un menu superior para poder ir rapidamente a cada parte de la pagina.

### 2. Ejercicio de galeria

Para la galeria use la API de JSONPlaceholder:

```text
https://jsonplaceholder.typicode.com/photos?_limit=10
```

Use `_limit=10` para traer solo 10 fotos, porque el taller pide minimo 10 imagenes.

Como las imagenes originales de JSONPlaceholder no cargaban bien en el navegador, deje la informacion de esa API y use `picsum.photos` para mostrar las imagenes en las tarjetas.

En el archivo `app.js` cree la funcion `cargarGaleria()`. Esta funcion usa `fetch` para pedir las fotos, convierte la respuesta a JSON y luego recorre el arreglo con `forEach`.

Por cada foto se crea una tarjeta en pantalla con:

- Imagen.
- Titulo.
- ID del album.
- ID de la foto.

### 3. Ejercicio del clima

Para el clima use la API de OpenWeatherMap:

```text
https://api.openweathermap.org/data/2.5/weather
```

Como esta API necesita una key, la deje configurada en el archivo `app.js`. En la pagina solo se debe escribir la ciudad.

Cuando el usuario da clic en "Buscar clima", se ejecuta una funcion que:

- Toma la ciudad escrita.
- Usa la API key configurada.
- Hace la peticion con `fetch`.
- Usa `units=metric` para mostrar la temperatura en grados Celsius.
- Usa `lang=es` para mostrar la descripcion del clima en espanol.

La tarjeta del resultado muestra:

- Ciudad y pais.
- Descripcion del clima.
- Temperatura actual.
- Sensacion termica.
- Humedad.

### 4. Ejercicio de Pokedex

Para la Pokedex use la API de PokeAPI:

```text
https://pokeapi.co/api/v2/pokemon/
```

En la pagina se puede buscar un pokemon por nombre o por numero.

Cuando se envia el formulario, el programa:

- Toma el nombre o numero escrito.
- Lo convierte a minusculas.
- Hace la peticion a PokeAPI.
- Muestra una tarjeta con la informacion recibida.

La tarjeta del pokemon muestra:

- Foto oficial.
- Nombre.
- Altura.
- Peso.
- Tipo.
- Habilidades.
- Estadisticas o poderes.

### 5. Manejo de errores

Agregue mensajes basicos para avisar cuando:

- Las fotos no cargan.
- Falta escribir la ciudad.
- La ciudad no existe o la API key no es valida.
- El pokemon buscado no existe.

Tambien use `try` y `catch` para controlar errores en las peticiones.

## Como ejecutar el proyecto

Como el proyecto solo usa HTML, CSS y JavaScript, se puede abrir directamente el archivo `index.html` en el navegador.

Tambien se puede ejecutar con un servidor local usando Python:

```bash
python -m http.server 5500
```

Luego se abre esta direccion en el navegador:

```text
http://localhost:5500
```

## Nota sobre OpenWeatherMap

Para este taller la API key de OpenWeatherMap ya quedo configurada en el codigo.

JSONPlaceholder y PokeAPI no necesitan key.
