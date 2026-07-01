/*
Ejercicio 03 - Agregar elementos a una lista

Tema principal:
createElement, appendChild, inputs

HTML base sugerido:
<input type="text" id="tarea" placeholder="Nueva tarea">
<button id="btnAgregar">Agregar</button>
<ul id="listaTareas"></ul>

Consigna:
Agregar el texto del input como un nuevo li dentro de la lista.
Luego de agregarlo, limpiar el input.
No agregar tareas vacías.
*/

'use strict';

// Resolver a partir de aquí

var inputTarea = document.getElementById('tarea');
var btnAgregar = document.getElementById('btnAgregar');
var listaTareas = document.getElementById('listaTareas');

btnAgregar.addEventListener('click', function () {
  var texto = inputTarea.value.trim();

  if (texto === '') {
    return;
  }

  var li = document.createElement('li');
  li.textContent = texto;
  listaTareas.appendChild(li);

  inputTarea.value = '';
  inputTarea.focus();
});
