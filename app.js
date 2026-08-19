const contenedorFotos = document.getElementById('contenedorFotos');
const mensajeGaleria = document.getElementById('mensajeGaleria');

const formClima = document.getElementById('formClima');
const ciudad = document.getElementById('ciudad');
const mensajeClima = document.getElementById('mensajeClima');
const resultadoClima = document.getElementById('resultadoClima');
const keyClima = '0d0f545ce6254d7c4f4bd155d14bb1d9';

const formPokemon = document.getElementById('formPokemon');
const nombrePokemon = document.getElementById('nombrePokemon');
const mensajePokemon = document.getElementById('mensajePokemon');
const resultadoPokemon = document.getElementById('resultadoPokemon');

async function cargarGaleria() {
  try {
    const respuesta = await fetch('https://jsonplaceholder.typicode.com/photos?_limit=10');
    const fotos = await respuesta.json();

    contenedorFotos.innerHTML = '';

    fotos.forEach(function(foto) {
      const tarjeta = document.createElement('article');
      tarjeta.className = 'foto-card';
      tarjeta.innerHTML = `
        <img src="https://picsum.photos/seed/foto-${foto.id}/400/300" alt="${foto.title}">
        <div class="foto-info">
          <h3>${foto.title}</h3>
          <p>Album: ${foto.albumId}</p>
          <p>ID: ${foto.id}</p>
        </div>
      `;
      contenedorFotos.appendChild(tarjeta);
    });

    mensajeGaleria.textContent = 'Galeria cargada correctamente.';
  } catch (error) {
    mensajeGaleria.textContent = 'No se pudieron cargar las fotos.';
    console.log(error);
  }
}

formClima.addEventListener('submit', async function(evento) {
  evento.preventDefault();

  const ciudadBuscada = ciudad.value.trim();

  if (ciudadBuscada === '') {
    mensajeClima.textContent = 'Debes escribir una ciudad.';
    return;
  }

  buscarClima(ciudadBuscada);
});

async function buscarClima(ciudadBuscada) {
  try {
    mensajeClima.textContent = 'Buscando clima...';
    resultadoClima.innerHTML = '';

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudadBuscada}&appid=${keyClima}&units=metric&lang=es`;
    const respuesta = await fetch(url);

    if (respuesta.status === 401) {
      throw new Error('La API key configurada no es valida o aun no esta activa.');
    }

    if (!respuesta.ok) {
      throw new Error('No se encontro la ciudad o la API key no es valida.');
    }

    const datos = await respuesta.json();

    resultadoClima.innerHTML = `
      <article class="tarjeta clima-card">
        <div>
          <h3>${datos.name}, ${datos.sys.country}</h3>
          <p>${datos.weather[0].description}</p>
          <p>Sensacion termica: ${Math.round(datos.main.feels_like)} grados</p>
          <p>Humedad: ${datos.main.humidity}%</p>
        </div>
        <div class="temperatura">${Math.round(datos.main.temp)} grados C</div>
      </article>
    `;

    mensajeClima.textContent = 'Consulta realizada.';
  } catch (error) {
    mensajeClima.textContent = error.message;
    console.log(error);
  }
}

formPokemon.addEventListener('submit', async function(evento) {
  evento.preventDefault();

  const pokemonBuscado = nombrePokemon.value.trim().toLowerCase();

  if (pokemonBuscado === '') {
    mensajePokemon.textContent = 'Debes escribir el nombre o numero de un pokemon.';
    return;
  }

  buscarPokemon(pokemonBuscado);
});

async function buscarPokemon(pokemonBuscado) {
  try {
    mensajePokemon.textContent = 'Buscando pokemon...';
    resultadoPokemon.innerHTML = '';

    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonBuscado}`);

    if (!respuesta.ok) {
      throw new Error('No se encontro ese pokemon.');
    }

    const pokemon = await respuesta.json();
    const habilidades = pokemon.abilities.map(function(item) {
      return item.ability.name;
    });
    const tipos = pokemon.types.map(function(item) {
      return item.type.name;
    });
    const poderes = pokemon.stats.map(function(item) {
      return `${item.stat.name}: ${item.base_stat}`;
    });

    resultadoPokemon.innerHTML = `
      <article class="tarjeta pokemon-card">
        <img src="${pokemon.sprites.other['official-artwork'].front_default}" alt="${pokemon.name}">
        <div>
          <h3>${pokemon.name.toUpperCase()}</h3>
          <p>Altura: ${pokemon.height}</p>
          <p>Peso: ${pokemon.weight}</p>
          <p>Tipo: ${tipos.join(', ')}</p>
          <p>Habilidades: ${habilidades.join(', ')}</p>
          <div class="datos">
            ${poderes.map(function(poder) {
              return `<span class="dato">${poder}</span>`;
            }).join('')}
          </div>
        </div>
      </article>
    `;

    mensajePokemon.textContent = 'Pokemon encontrado.';
  } catch (error) {
    mensajePokemon.textContent = error.message;
    console.log(error);
  }
}

cargarGaleria();
