// Ejercicio 15 - Buscar especie y mostrar color/hábitat
// Tema: GET a otro endpoint de PokeAPI
/*
HTML sugerido:
<input type="text" id="pokemonInput" placeholder="Ej: eevee">
<button id="btnBuscar">Buscar especie</button>
<div id="resultado"></div>

Consigna:
Realizar una petición GET al endpoint de species:
https://pokeapi.co/api/v2/pokemon-species/{nombre}

Mostrar:
- nombre
- color
- hábitat, si existe
- si es legendario o no

Pistas:
- color.name contiene el color.
- habitat puede ser null, validar antes de acceder a habitat.name.
- is_legendary es true o false.

Objetivo:
Practicar consumo de otro endpoint, validación de propiedades null y renderizado condicional.
*/

// Resolución del alumno:
const pokemonInput = document.getElementById("pokemonInput");
const btnBuscar = document.getElementById("btnBuscar");
const resultado = document.getElementById("resultado");

btnBuscar.addEventListener("click", function () {

    const nombre = pokemonInput.value.toLowerCase();

    fetch(`https://pokeapi.co/api/v2/pokemon-species/${nombre}`)
        .then(function (respuesta) {
            return respuesta.json();
        })
        .then(function (datos) {

            let habitat;

            if (datos.habitat === null) {
                habitat = "No tiene";
            } else {
                habitat = datos.habitat.name;
            }

            let legendario;

            if (datos.is_legendary) {
                legendario = "Sí";
            } else {
                legendario = "No";
            }

            resultado.innerHTML = `
                <h2>${datos.name}</h2>
                <p><strong>Color:</strong> ${datos.color.name}</p>
                <p><strong>Hábitat:</strong> ${habitat}</p>
                <p><strong>Legendario:</strong> ${legendario}</p>
            `;
        })
        .catch(function () {
            resultado.innerHTML = "<p>Pokémon no encontrado.</p>";
        });

});