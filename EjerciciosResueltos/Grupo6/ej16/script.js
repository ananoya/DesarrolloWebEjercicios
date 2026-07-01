/*
Ejercicio 16 - Mostrar u ocultar un párrafo

Tema principal:
display, eventos, condicionales

HTML base sugerido:
<p id="parrafo">Este contenido se puede ocultar.</p>
<button id="btnToggle">Mostrar/Ocultar</button>

Consigna:
Al hacer click, ocultar el párrafo si está visible y mostrarlo si está oculto.
*/

'use strict';

// Resolver a partir de aquí

const parrafo = document.getElementById('parrafo');
const btnToggle = document.getElementById('btnToggle');

btnToggle.addEventListener('click', () => {
    if (parrafo.style.display === 'none') {
        parrafo.style.display = 'block';
    } else {
        parrafo.style.display = 'none';
    }
});