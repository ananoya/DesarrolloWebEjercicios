/*
Ejercicio 22 - Validar edad mínima

Tema principal:
condicionales, inputs

HTML base sugerido:
<input type="number" id="edad" placeholder="Edad">
<button id="btnValidar">Validar edad</button>
<p id="resultado"></p>

Consigna:
Si la edad es 18 o más, mostrar "Puede ingresar".
Si es menor, mostrar "No puede ingresar".
*/

'use strict';

// Resolver a partir de aquí

var inputEdad = document.getElementById('edad');
var btnValidar = document.getElementById('btnValidar');
var resultado = document.getElementById('resultado');

btnValidar.addEventListener('click', function () {
  var valor = inputEdad.value.trim();

  if (valor === '') {
    resultado.textContent = 'Debe ingresar una edad';
    return;
  }

  var edad = Number(valor);

  if (isNaN(edad) || edad < 0) {
    resultado.textContent = 'Edad no válida';
    return;
  }

  if (edad >= 18) {
    resultado.textContent = 'Puede ingresar';
  } else {
    resultado.textContent = 'No puede ingresar';
  }
});
