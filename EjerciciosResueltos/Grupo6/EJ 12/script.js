// Ejercicio 12 - Mostrar estadísticas base
// Tema: recorrer stats
/*
HTML sugerido:
<input type="text" id="pokemonInput" placeholder="Ej: mewtwo">
<button id="btnBuscar">Ver estadísticas</button>
<ul id="listaStats"></ul>

Consigna:
Buscar un Pokémon y mostrar sus estadísticas base en una lista.

Cada item debe mostrar:
Nombre de la estadística: valor base

Ejemplo:
hp: 106
attack: 110
defense: 90

Pista:
Las estadísticas están en data.stats.
Cada elemento posee:
- base_stat
- stat.name

Objetivo:
Recorrer arrays de objetos anidados y renderizar información.
*/

'use strict'; 

// Resolución del alumno:
 
var pokemonInput = document.getElementById('pokemonInput'); 
var btnBuscar = document.getElementById('btnBuscar'); 
var listaStats = document.getElementById('listaStats'); // el <ul> donde van las stats 
 
btnBuscar.addEventListener('click', function() { 
   var pokemonName = pokemonInput.value.toLowerCase(); 
 
   if (!pokemonName) { 
       listaStats.innerHTML = '<li>Por favor, ingrese un nombre de Pokémon.</li>'; 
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
           listaStats.innerHTML = ''; 
 
           data.stats.forEach(function(s) { 
               var li = document.createElement('li'); 
               li.textContent = `${s.stat.name}: ${s.base_stat}`;  
               listaStats.appendChild(li); 
           }); 
       }) 
       .catch(function(error) { 
           console.error('Error:', error); 
           listaStats.innerHTML = '<li>Error al buscar el Pokémon.</li>'; 
       }); 
}); 