// Ejercicio 10 - Comparar peso de dos Pokémon
// Tema: dos peticiones GET
/*

Consigna:
Buscar dos Pokémon usando dos peticiones GET a PokeAPI.
Comparar sus pesos y mostrar cuál pesa más.

Validaciones:
- Ambos inputs deben estar completos.
- Si alguno no existe, mostrar "Uno de los Pokémon no fue encontrado".

Objetivo:
Practicar múltiples peticiones asincrónicas y comparación de datos.
*/

// Resolución del alumno:

"use strict";

const imput1 = document.getElementById("pokemon1");
const imput2 = document.getElementById("pokemon2");
const boton = document.getElementById("btnComparar");
const resultado = document.getElementById("resultado");

boton.addEventListener("click", async() => {
    const nombre1 = imput1.value.trim().toLowerCase();
    const nombre2 = imput2.value.trim().toLowerCase();
    
 if(!nombre1 || !nombre2) {
    resultado.textContent = "porfavor rellene todos los campos";
    return;
 }
try{
    const conexion1 = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre1}`);
    if(!conexion1.ok) {throw new Error()}
    const pokemon1 = await conexion1.json();

    const conexion2 = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre2}`);
    if(!conexion2.ok) {throw new Error()}
    const pokemon2 = await conexion2.json();

    if(pokemon1.weight > pokemon2.weight) {
        resultado.textContent = `${pokemon1.name} es más pesado que ${pokemon2.name}`;
    } else if(pokemon1.weight < pokemon2.weight) {
        resultado.textContent = `${pokemon2.name} es más pesado que ${pokemon1.name}`;
    } else {
        resultado.textContent = `${pokemon1.name} y ${pokemon2.name} pesan lo mismo`;
    }

} catch (error) {
    resultado.textContent = "Error al obtener los datos de los pokemones. Por favor, verifica los nombres ingresados.";

}});