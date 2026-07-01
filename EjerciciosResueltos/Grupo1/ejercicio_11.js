/*
Ejercicio 11 - Convertir texto a mayúsculas

Tema principal:
strings, toUpperCase, inputs

HTML base sugerido:
<input type="text" id="texto" placeholder="Escriba algo">
<button id="btnConvertir">Convertir</button>
<p id="resultado"></p>

Consigna:
Al hacer click, mostrar el texto ingresado en mayúsculas dentro del párrafo resultado.
*/

'use strict';

// Resolver a partir de aquí

const texto = document.getElementById('texto');
const btnConvertir = document.getElementById('btnConvertir');
const resultado = document.getElementById('resultado');

btnConvertir.addEventListener('click', () => {
  resultado.textContent = texto.value.toUpperCase();
});
