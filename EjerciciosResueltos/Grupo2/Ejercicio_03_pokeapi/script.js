'use strict';

const btnCargar = document.querySelector('#btnCargar');
const btnVolver = document.querySelector('#btnVolver');
const listaPokemon = document.querySelector('#listaPokemon');

btnVolver.style.display = 'none';

btnCargar.addEventListener('click', cargarPokemon);
btnVolver.addEventListener('click', volverInicio);

async function cargarPokemon() {

    try {

        listaPokemon.innerHTML = '<li>Cargando Pokémon...</li>';

        const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
        const data = await response.json();

        listaPokemon.innerHTML = '';

        data.results.forEach(pokemon => {

            const li = document.createElement('li');
            li.textContent = pokemon.name;

            listaPokemon.appendChild(li);

        });

        btnVolver.style.display = 'inline-block';
        btnCargar.style.display = 'none';

    } catch (error) {

        console.error(error);
        listaPokemon.innerHTML = '<li>Error al cargar los Pokémon.</li>';

    }
}

function volverInicio() {

    listaPokemon.innerHTML = '';
    btnVolver.style.display = 'none';
    btnCargar.style.display = 'inline-block';

}