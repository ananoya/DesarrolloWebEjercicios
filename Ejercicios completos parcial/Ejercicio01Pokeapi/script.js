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
'use strict';
///constantes que traigo del html
const pokemonInput = document.querySelector('#pokemonInput');
const btnBuscar =document.querySelector('#btnBuscar');
const resultado = document.querySelector('#resultado');

//evento q se dispara a la funcion
btnBuscar.addEventListener('click', async function ()  {

    const nombre = pokemonInput.value.trim().toLowerCase();

    //validaciones pedidas
    //validacion si esta vacio el campo
    if(nombre ===''){
        //textContent cambiar el texto para q muestre algo
        resultado.textContent ='Ingrese un nombre de Pokemon';
        return;
    }

    
    try{
        const respuesta = await fetch (`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        //validacion de pokemon no encontrado 
        
        //verifico el estado de la peticion hecha y ahi puedo saber si el pokemon existe ono
        if(!respuesta.ok){
            throw new Error('Pokemon no encontrado');
        }

        const data = await respuesta.json();

        resultado.innerHTML=`
        <h2>${data.name}</h2>
        <p>ID:${data.id}</p>
        <img src="${data.sprites.front_default}" alt="${data.name}">
        `;
    }
    catch (error)
    {
        resultado.textContent ='Pokemon no encontrado';
    }


});