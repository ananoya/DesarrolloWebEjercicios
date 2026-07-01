'use strict';

const limite = document.querySelector('#limite');
const btnCargar = document.querySelector('#btnCargar');
const listaPokemon = document.querySelector('#listaPokemon');
const mensaje = document.querySelector('#mensaje');

btnCargar.addEventListener('click', cargarPokemon);

async function cargarPokemon() {

    const cantidad = Number(limite.value);

    mensaje.textContent = '';
    listaPokemon.innerHTML = '';

    if (limite.value === '') {
        mensaje.textContent = 'Ingrese una cantidad';
        return;
    }

    if (cantidad < 1 || cantidad > 50) {
        mensaje.textContent = 'La cantidad debe estar entre 1 y 50';
        return;
    }

    try {

        const response = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${cantidad}`);
        const data = await response.json();

        data.results.forEach(pokemon => {

            const li = document.createElement('li');
            li.textContent = pokemon.name;

            listaPokemon.appendChild(li);

        });

    } catch (error) {

        console.error(error);
        mensaje.textContent = 'Error al cargar los Pokémon';

    }
}