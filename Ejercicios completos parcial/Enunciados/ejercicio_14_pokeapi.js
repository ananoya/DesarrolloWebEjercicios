// Ejercicio 14 - Paginación simple de Pokémon
// Tema: offset + limit
/*
HTML sugerido:
<button id="btnAnterior">Anterior</button>
<button id="btnSiguiente">Siguiente</button>
<ul id="listaPokemon"></ul>
<p id="paginaActual"></p>

Consigna:
Crear una paginación simple usando PokeAPI.
Cada página debe mostrar 10 Pokémon.

Endpoint:
https://pokeapi.co/api/v2/pokemon?limit=10&offset={offset}

Reglas:
- La primera página usa offset 0.
- Al hacer click en Siguiente, aumentar el offset en 10.
- Al hacer click en Anterior, disminuir el offset en 10.
- No permitir que el offset sea menor a 0.

Mostrar también el número de página actual.

Objetivo:
Practicar estado en variables, query params, eventos y renderizado.
*/

// Resolución del alumno:
