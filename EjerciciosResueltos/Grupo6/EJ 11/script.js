// Ejercicio 11 - Buscar movimiento de un Pokémon
// Tema: filtrado dentro de arrays grandes
/*

Consigna:
Buscar un Pokémon y verificar si dentro de sus movimientos existe el movimiento ingresado.

Ejemplo:
Pokémon: pikachu
Movimiento: thunderbolt
Salida: "Pikachu puede usar thunderbolt"

Si no lo tiene:
"Pikachu no tiene ese movimiento"

Pista:
Los movimientos están en data.moves.
Cada movimiento tiene move.name.

Objetivo:
Practicar some(), arrays y datos obtenidos desde una API.
*/

'use strict';

// Resolución del alumno:

var pokemonInput = document.getElementById('pokemonInput');
var movimientoInput = document.getElementById('movimientoInput');
var btnBuscar = document.getElementById('btnBuscar');
var resultado = document.getElementById('resultado');

btnBuscar.addEventListener('click', function() {
    var pokemonName = pokemonInput.value.toLowerCase();
    var movimientoName = movimientoInput.value.toLowerCase();

    if (!pokemonName || !movimientoName) {
        resultado.textContent = 'Por favor, ingrese un nombre de Pokémon y un movimiento.';
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)
        .then(function(response) {
            if (!response.ok) {
                throw new Error('Pokémon no encontrado');
            }
            return response.json();
        })
        .then(function(data) {
            var nombrePokemon = data.name.charAt(0).toUpperCase() + data.name.slice(1);
            var tieneMovimiento = data.moves.some(function(movimiento) {
                return movimiento.move.name.toLowerCase() === movimientoName;
            });

            if (tieneMovimiento) {
                resultado.textContent = nombrePokemon + " puede usar " + movimientoName;
            } else {
                resultado.textContent = nombrePokemon + " no tiene ese movimiento";
            }
        })
        .catch(function(error) {
            console.error('Error:', error);
            resultado.textContent = 'Error al buscar el Pokémon o el movimiento.';
        });
});