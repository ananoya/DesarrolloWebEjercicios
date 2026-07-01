/*
Ejercicio 37 - Ordenar nombres alfabéticamente

Tema principal:
arrays, sort, renderizado

HTML base sugerido:
<button id="btnOrdenar">Ordenar</button>
<ul id="listaNombres"></ul>

Datos:
const nombres = ["Sofía", "Ana", "Pedro", "Bruno", "Carla"];

Consigna:
Mostrar los nombres originales en pantalla.
Al hacer click, ordenarlos alfabéticamente y volver a renderizar la lista.
*/

'use strict';

// Resolver a partir de aquí

const nombres = ["Sofía", "Ana", "Pedro", "Bruno", "Carla"];

const btnOrdenar = document.getElementById('btnOrdenar');
const listaNombres = document.getElementById('listaNombres');

function mostrarNombres() {
    listaNombres.innerHTML = '';

    nombres.forEach(nombre => {
        const li = document.createElement('li');
        li.textContent = nombre;
        listaNombres.appendChild(li);
    });
}

// Mostrar lista original
mostrarNombres();

btnOrdenar.addEventListener('click', () => {
    nombres.sort();
    mostrarNombres();
});
