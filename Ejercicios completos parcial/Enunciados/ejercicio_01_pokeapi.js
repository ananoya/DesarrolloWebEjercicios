// Ejercicio 01 - Buscar un Pokémon por nombre
// Tema: fetch GET básico + input + renderizado
/*
HTML sugerido:
<input type="text" id="pokemonInput" placeholder="Ej: pikachu">
<button id="btnBuscar">Buscar</button>
<div id="resultado"></div>

Consigna:
Al hacer click en el botón, obtener el valor del input y realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon/{nombre}

Mostrar en #resultado:
- nombre del Pokémon
- ID
- imagen frontal: sprites.front_default

Validaciones:
- Si el input está vacío, mostrar "Ingrese un nombre de Pokémon".
- Si el Pokémon no existe, mostrar "Pokémon no encontrado".

Objetivo:
Practicar fetch, async/await, captura de errores y manipulación del DOM.
*/

// Resolución del alumno:
