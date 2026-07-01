// Ejercicio 08 - Cargar Pokémon aleatorio
// Tema: Math.random + fetch
/*
HTML sugerido:
<button id="btnAleatorio">Pokémon aleatorio</button>
<div id="resultado"></div>

Consigna:
Al hacer click, generar un número aleatorio entre 1 y 151.
Luego realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon/{numeroAleatorio}

Mostrar:
- nombre
- imagen
- ID

Objetivo:
Combinar Math.random, fetch y manipulación del DOM.
*/

// Resolución del alumno:

// Referencias al DOM
const boton = document.getElementById('btnAleatorio');
const resultado = document.getElementById('resultado');

// Al hacer click, buscamos un Pokémon aleatorio
boton.addEventListener('click', async function () {
  // 1) Número aleatorio entre 1 y 151
  const id = Math.floor(Math.random() * 151) + 1;

  // Mensaje mientras carga
  resultado.innerHTML = 'Cargando...';

  try {
    // 2) Petición GET a la PokeAPI
    const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon/' + id);

    if (!respuesta.ok) {
      throw new Error('No se pudo obtener el Pokémon (status ' + respuesta.status + ')');
    }

    // 3) Convertimos la respuesta a objeto JavaScript
    const pokemon = await respuesta.json();

    // 4) Mostramos nombre, imagen e ID
    resultado.innerHTML =
      '<h2>' + pokemon.name + '</h2>' +
      '<img src="' + pokemon.sprites.front_default + '" alt="' + pokemon.name + '">' +
      '<p>ID: ' + pokemon.id + '</p>';

  } catch (error) {
    resultado.innerHTML = 'Error: ' + error.message;
  }
});


