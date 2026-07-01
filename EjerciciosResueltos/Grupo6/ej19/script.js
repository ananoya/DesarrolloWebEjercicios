/*
Ejercicio 19 - Eliminar un elemento de una lista

Tema principal:
remove, botones dinámicos

HTML base sugerido:
<ul id="lista">
  <li>Elemento 1 <button class="eliminar">Eliminar</button></li>
  <li>Elemento 2 <button class="eliminar">Eliminar</button></li>
  <li>Elemento 3 <button class="eliminar">Eliminar</button></li>
</ul>

Consigna:
Al hacer click en un botón eliminar, borrar el li correspondiente.
*/

'use strict';

// Resolver a partir de aquí


var botonesEliminar = document.querySelectorAll('.eliminar');

for (var i = 0; i < botonesEliminar.length; i++) {
    
    botonesEliminar[i].addEventListener('click', function(evento) {
        
        var botonClickeado = evento.target;
        var filaLi = botonClickeado.parentNode;
        filaLi.remove();
        
    });
}


