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
