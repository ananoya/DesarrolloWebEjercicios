/*
Ejercicio 01 - Cambiar texto de un elemento

Tema principal:
DOM básico, click, textContent

HTML base sugerido:
<h1 id="titulo">Título original</h1>
<button id="btnCambiar">Cambiar título</button>

Consigna:
Al hacer click en el botón, cambiar el texto del h1 por:
"Título modificado con JavaScript".
*/

'use strict';

// Resolver a partir de aquí

const titulo = document.getElementById('titulo');
const btnCambiar = document.getElementById('btnCambiar');

btnCambiar.addEventListener('click', () => {
  titulo.textContent = 'Título modificado con JavaScript';
});
