/*
Ejercicio 02 - Validar input vacío

Tema principal:
inputs, value, trim, condicionales

HTML base sugerido:
<input type="text" id="nombre" placeholder="Ingrese su nombre">
<button id="btnValidar">Validar</button>
<p id="mensaje"></p>

Consigna:
Validar si el input está vacío.
Si está vacío, mostrar "El nombre es obligatorio".
Si tiene contenido, mostrar "Nombre ingresado correctamente".
*/

'use strict';

// Resolver a partir de aquí

const input = document.getElementById('nombre');
const boton = document.getElementById('btnValidar');
const mensaje = document.getElementById('mensaje');

boton.addEventListener('click', function() {
    let nombre = input.value.trim();

if(nombre === ''){
    mensaje.textContent = 'El nombre es obligatorio';
} else{
    mensaje.textContent = 'Nombre ingresado correctamente';
}});

