// Ejercicio 09 - Buscar Pokémon y cambiar color según tipo
// Tema: condicionales + estilos DOM
/*
HTML sugerido:
<input type="text" id="pokemonInput" placeholder="Ej: bulbasaur">
<button id="btnBuscar">Buscar</button>
<div id="card"></div>

Consigna:
Buscar un Pokémon por nombre y mostrar una tarjeta.
El color de fondo de la tarjeta debe cambiar según el primer tipo del Pokémon:

- grass: lightgreen
- fire: tomato
- water: lightblue
- electric: khaki
- otro tipo: lightgray

Pista:
El primer tipo se obtiene desde:
data.types[0].type.name

Objetivo:
Practicar condicionales, acceso a objetos anidados y modificación de estilos desde JS.
*/

// Resolución del alumno:



let input = document.getElementById('pokemonInput');
let boton = document.getElementById('btnBuscar');
let card = document.getElementById('card');

boton.addEventListener('click', async function () {
  // 1) Tomamos lo que escribió el usuario, limpio y en minúscula
  let nombre = input.value.trim().toLowerCase();

  // Validación: si está vacío, no buscamos
  if (nombre === '') {
    card.textContent = 'Escribí el nombre de un Pokémon';
    return;
  }

  card.textContent = 'Buscando...';

  try {
    // 2) Petición a la PokeAPI con el nombre
    let respuesta = await fetch('https://pokeapi.co/api/v2/pokemon/' + nombre);

    if (!respuesta.ok) {
      throw new Error('No se encontró el Pokémon "' + nombre + '"');
    }

    let data = await respuesta.json();

    // 3) Primer tipo del Pokémon
     let = data.types[0].type.name;

    // 4) Elegimos el color según el tipo
    var color;
    if (tipo === 'grass') {
      color = 'lightgreen';
    } else if (tipo === 'fire') {
      color = 'tomato';
    } else if (tipo === 'water') {
      color = 'lightblue';
    } else if (tipo === 'electric') {
      color = 'khaki';
    } else {
      color = 'lightgray';
    }

    // 5) Armamos la tarjeta y le aplicamos el color
    card.innerHTML =
      '<h2>' + data.name + '</h2>' +
      '<img src="' + data.sprites.front_default + '" alt="' + data.name + '">' +
      '<p>Tipo: ' + tipo + '</p>';

    card.style.backgroundColor = color;

  } catch (error) {
    card.textContent = 'Error: ' + error.message;
    card.style.backgroundColor = 'lightgray';
  }
});

