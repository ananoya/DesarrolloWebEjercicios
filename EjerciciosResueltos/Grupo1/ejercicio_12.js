/*
Ejercicio 12 - Mostrar longitud de una palabra

Tema principal:
strings, length, condicionales

HTML base sugerido:
<input type="text" id="palabra" placeholder="Ingrese una palabra">
<button id="btnCalcular">Calcular longitud</button>
<p id="resultado"></p>

Consigna:
Mostrar cuántos caracteres tiene la palabra ingresada.
Si el input está vacío, mostrar "Debe ingresar una palabra".
*/

'use strict';

// Resolver a partir de aquí

var inputPalabra = document.getElementById('palabra');
var btnCalcular = document.getElementById('btnCalcular');
var resultado = document.getElementById('resultado');

btnCalcular.addEventListener('click', function () {
  var palabra = inputPalabra.value.trim();

  if (palabra === '') {
    resultado.textContent = 'Debe ingresar una palabra';
    return;
  }

  resultado.textContent = 'La palabra tiene ' + palabra.length + ' caracteres';
});
