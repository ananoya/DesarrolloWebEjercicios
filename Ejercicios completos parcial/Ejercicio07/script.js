/*
Ejercicio 07 - Contador de caracteres

Tema principal:
input event, strings, length

HTML base sugerido:
<textarea id="comentario" placeholder="Escriba un comentario"></textarea>
<p id="cantidad">Caracteres: 0</p>

Consigna:
Actualizar en tiempo real la cantidad de caracteres escritos en el textarea.
*/

'use strict';

const comentario= document.querySelector("#comentario");
const cantidad = document.querySelector("#cantidad");

comentario.addEventListener("input", ActualizarContador)

function ActualizarContador(){

    const cantidadActualizada= comentario.value.length

    cantidad.innerHTML = `<p>Caracteres: ${cantidadActualizada}</p>`

}