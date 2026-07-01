// Ejercicio 06 - Mostrar tipos de un Pokémon
// Tema: map + renderizado
/*
HTML sugerido:
<input type="text" id="pokemonInput" placeholder="Ej: charizard">
<button id="btnBuscar">Ver tipos</button>
<div id="resultado"></div>

Consigna:
Buscar un Pokémon por nombre y mostrar sus tipos.

Ejemplo de salida:
Charizard
Tipos: fire, flying

Pista:
Los tipos están en la propiedad types.
Cada elemento posee type.name.

Objetivo:
Practicar map, arrays y strings generados desde datos de una API.
*/

'use strict';

// Resolución del alumno:

const imput=document.getElementById("pokemonInput");
const boton = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", async() => {
const nombre=imput.value.toLowerCase();
 
if(!nombre){
    resultado.textContent="Porfavor Introduce el nombre de un pokemon";
    return;
}

try{
    const respuesta= await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
    if(!respuesta.ok){
        throw new Error();
    }
    const pokemon= await respuesta.json();
    const tipos=pokemon.types.map(tipo=>tipo.type.name).join(",");
    resultado.textContent = pokemon.name + " - Tipos: " + tipos;
}catch(error){
    resultado.textContent="Pokemon no encontrado, porfavor introduce un nombre valido";
}

});