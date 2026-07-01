// Ejercicio 13 - Listado con botón para ver detalle
// Tema: eventos en elementos creados dinámicamente
/*
HTML sugerido:
<button id="btnCargar">Cargar primeros 10</button>
<div id="listaPokemon"></div>
<div id="detalle"></div>

Consigna:
Al hacer click en "Cargar primeros 10", obtener:
https://pokeapi.co/api/v2/pokemon?limit=10

Por cada Pokémon, crear un botón con su nombre.
Al hacer click en cada botón, buscar el detalle de ese Pokémon usando su URL o su nombre.
Mostrar en #detalle:
- nombre
- imagen
- altura
- peso

Objetivo:
Practicar renderizado dinámico, eventos en botones creados desde JS y segunda petición GET.
*/

// Resolución del alumno:
'use strict';

const btnCargar = document.getElementById("btnCargar");
const listaPokemon = document.getElementById("listaPokemon");
const detalle = document.getElementById("detalle");

btnCargar.addEventListener("click", async () => {
    listaPokemon.innerHTML = "";
    detalle.innerHTML = "";

    try {
        const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const datos = await respuesta.json();

        datos.results.forEach(pokemon => {
            const boton = document.createElement("button");
            boton.textContent = pokemon.name.toUpperCase();
            
            boton.style.margin = "5px"; 

            boton.addEventListener("click", () => {
                buscarDetalle(pokemon.url);
            });
            listaPokemon.appendChild(boton);
        });
    } catch (error) {
        console.error("Hubo un error al cargar la lista:", error);
        listaPokemon.innerHTML = "<p>Error al conectar con la API.</p>";
    }
});

async function buscarDetalle(url) {
    try {
        const respuesta = await fetch(url);
        const pokemon = await respuesta.json();

        detalle.innerHTML = `
            <div style="border: 1px solid #ccc; padding: 15px; margin-top: 15px; border-radius: 8px; width: fit-content;">
                <h2>${pokemon.name.toUpperCase()}</h2>
                <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" style="width: 150px;">
                <p><strong>Altura:</strong> ${pokemon.height / 10} m</p>
                <p><strong>Peso:</strong> ${pokemon.weight / 10} kg</p>
            </div>
        `;
    } catch (error) {
        console.error("Hubo un error al cargar el detalle:", error);
        detalle.innerHTML = "<p>No se pudo cargar el detalle de este Pokémon.</p>";
    }
}