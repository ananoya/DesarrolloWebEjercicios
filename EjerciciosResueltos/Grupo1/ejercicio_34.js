/*
Ejercicio 34 - Radio buttons de nivel

Tema principal:
querySelector, checked

HTML base sugerido:
<label><input type="radio" name="nivel" value="Básico"> Básico</label>
<label><input type="radio" name="nivel" value="Intermedio"> Intermedio</label>
<label><input type="radio" name="nivel" value="Avanzado"> Avanzado</label>
<button id="btnVerNivel">Ver nivel</button>
<p id="resultado"></p>

Consigna:
Mostrar el nivel seleccionado.
Si no hay ninguno seleccionado, mostrar un mensaje de error.
*/

'use strict';

// Resolver a partir de aquí

var btnVerNivel = document.getElementById('btnVerNivel');
var resultado = document.getElementById('resultado');

btnVerNivel.addEventListener('click', function () {
  var seleccionado = document.querySelector('input[name="nivel"]:checked');

  if (seleccionado === null) {
    resultado.textContent = 'Debe seleccionar un nivel';
    return;
  }

  resultado.textContent = 'Nivel seleccionado: ' + seleccionado.value;
});
