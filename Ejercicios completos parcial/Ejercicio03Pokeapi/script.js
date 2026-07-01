// Ejercicio 03 - Listar los primeros 20 Pokémon
// Tema: GET a endpoint de listado
/*
HTML sugerido:
<button id="btnCargar">Cargar Pokémon</button>
<ul id="listaPokemon"></ul>

Consigna:
Al hacer click en el botón, realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon?limit=20

Mostrar en la lista el nombre de cada Pokémon recibido.

Objetivo:
Practicar consumo de arrays desde una API y renderizado con createElement o innerHTML.
*/

// Resolución del alumno:

const btnCargar = document.querySelectorr('#btnCargar')
const lista = document.querySelectorr('#listaPokemon')
const resultado = document.querySelector('#')

btnCargar.addEventListener (' click', async function () {
    try {
    const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=20`)
        if (!respuesta.ok){
             throw new Error('Error al cargar los Pokémon');
        }
    
    
    }
    
    
})