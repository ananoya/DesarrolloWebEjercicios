/*
Ejercicio 20 - Marcar tarea como completada

Tema principal:
eventos, parentElement, classList

HTML base sugerido:
<ul id="listaTareas">
  <li>Estudiar JS <button class="completar">Completar</button></li>
  <li>Practicar DOM <button class="completar">Completar</button></li>
</ul>

CSS sugerido:
.completada { text-decoration: line-through; color: gray; }

Consigna:
Al hacer click en completar, agregar la clase completada al li correspondiente.
*/

'use strict';

// Resolver a partir de aquí

const botones = document.querySelectorAll('.completar');

for (let boton of botones) {
    boton.addEventListener('click', function () {
        boton.parentElement.classList.toggle('completada');
    });
}
