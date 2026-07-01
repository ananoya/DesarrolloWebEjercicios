// Ejercicio 07 - Crear una tarjeta de Pokémon
// Tema: card dinámica con datos de API
/*
HTML sugerido:
<input type="text" id="pokemonInput" placeholder="Ej: squirtle">
<button id="btnBuscar">Crear tarjeta</button>
<div id="contenedor"></div>

Consigna:
Buscar un Pokémon y generar una tarjeta HTML dentro de #contenedor.

Objetivo:
Integrar fetch, objetos, arrays y creación dinámica de HTML.
*/

'use strict';

// Resolución del alumno:

const input = document.getElementById('pokemonInput');
const boton = document.getElementById('btnBuscar');
const contenedor = document.getElementById('contenedor');

boton.addEventListener('click', async () => {
    const nombre = input.value.trim().toLowerCase();
    if (!nombre){
        contenedor.textContent = 'Por favor, ingresa el nombre de un Pokémon';
        return;
    }
        

    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        if (!respuesta.ok) throw new Error();
        
        const pokemon = await respuesta.json();

        contenedor.innerHTML = `
            <div class="card">
                <img src="${pokemon.sprites.front_default}">
                <h3>${pokemon.name}</h3>
                <p>ID: ${pokemon.id}</p>
                <p>Altura: ${pokemon.height}</p>
                <p>Peso: ${pokemon.weight}</p>
                <p>Tipos: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
            </div>
        `;

    } catch (error) {
        contenedor.textContent = 'Pokémon no encontrado';
    }
});