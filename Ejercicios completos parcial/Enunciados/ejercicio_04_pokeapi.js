// Ejercicio 04 - Listar Pokémon con límite ingresado por el usuario
// Tema: query params + validación
/*
HTML sugerido:
<input type="number" id="limite" placeholder="Cantidad de Pokémon">
<button id="btnCargar">Cargar</button>
<ul id="listaPokemon"></ul>
<p id="mensaje"></p>

Consigna:
El usuario debe ingresar una cantidad entre 1 y 50.
Realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon?limit={cantidad}

Mostrar los nombres en #listaPokemon.

Validaciones:
- Si está vacío, mostrar "Ingrese una cantidad".
- Si es menor a 1 o mayor a 50, mostrar "La cantidad debe estar entre 1 y 50".

Objetivo:
Practicar query params dinámicos, condicionales y renderizado de listas.
*/

// Resolución del alumno:
