// Ejercicio 02 - Buscar un Pokémon por ID
// Tema: fetch GET con parámetro numérico
/*
HTML sugerido:
<input type="number" id="pokemonId" placeholder="Ej: 25">
<button id="btnBuscar">Buscar por ID</button>
<div id="resultado"></div>

Consigna:
Al hacer click, realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon/{id}

Mostrar:
- nombre
- altura
- peso
- imagen frontal

Validaciones:
- El ID no puede estar vacío.
- El ID debe ser mayor a 0.
- Si no existe, mostrar un mensaje de error.

Objetivo:
Trabajar con inputs numéricos, endpoint dinámico y respuesta JSON.
*/

// Resolución del alumno:
'use strict';

const id = document.querySelector('#pokemonId');
const btnBuscar = document.querySelector('#btnBuscar');
const resultado = document.querySelector('#resultado');

btnBuscar.addEventListener('click', async function () {
    const id = pokemonId.value.trim();

    //valido que este ingresado en el input
    if(id === '' ){
        resultado.textContent = 'Ingrese el id del Pokemon';
        return;
    }


    //valido que el id ingresado sea mayor a cero
    if (id <= 0){
        resultado.textContent = 'El ID debe ser mayor a 0';
        return;
    }

    try{

        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);

        if(!respuesta.ok){
            throw new Error('No se ha encontrado el Pokemon por ID');

        }

        const data = await respuesta.json();

        resultado.innerHTML= `
        <h2>${data.name}</h2>
        <p>Altura: ${data.height}</p>
        <p>Peso: ${data.weight}</p>
        <p>img src =</p>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        `;
    }
    
    catch (error) {
    resultado.textContent = 'Pokémon no encontrado';
    }
    });
