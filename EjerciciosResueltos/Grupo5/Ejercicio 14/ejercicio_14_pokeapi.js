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
'use strict';
let offset = 0;
const limit = 10;
const btnAnterior = document.getElementById("btnAnterior");
const btnSiguiente = document.getElementById("btnSiguiente");
const listaPokemon = document.getElementById("listaPokemon");
const txtPaginaActual = document.getElementById("paginaActual");
const cargarPokemon = async () => {
    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`);
        const datos = await respuesta.json();
        listaPokemon.innerHTML = "";
        datos.results.forEach(pokemon => {
            const li = document.createElement("li");
            li.textContent = pokemon.name.toUpperCase();
            listaPokemon.appendChild(li);
        });
        // Ej: (0 / 10) + 1 = Pág 1 | (10 / 10) + 1 = Pág 2
        const pagina = (offset / limit) + 1;
        txtPaginaActual.textContent = `Página actual: ${pagina}`;
        // Así evitamos que el usuario reste y el offset quede en negativo (-10)
        btnAnterior.disabled = offset === 0;
    } catch (error) {
        console.error("Error al cargar la paginación:", error);
        listaPokemon.innerHTML = "<li>Error de conexión con la API.</li>";
    }
};
//Eventos de los botones
btnSiguiente.addEventListener("click", () => {
    offset += limit;  // Sumamos 10 al offset
    cargarPokemon();  // Volvemos a pedir datos a la API
});
btnAnterior.addEventListener("click", () => {
    if (offset >= limit) {
        offset -= limit;  // Restamos 10 al offset  
        cargarPokemon();
    }
});
cargarPokemon();