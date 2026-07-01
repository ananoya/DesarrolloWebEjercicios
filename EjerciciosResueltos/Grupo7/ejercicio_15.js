/*
Ejercicio 15 - Cambiar imagen

Tema principal:
atributos, src, eventos

HTML base sugerido:
<img id="imagen" src="img/imagen1.jpg" alt="Imagen inicial" width="250">
<button id="btnCambiarImagen">Cambiar imagen</button>

Consigna:
Al hacer click, cambiar el atributo src de la imagen por "img/imagen2.jpg".
*/

'use strict';

// Resolver a partir de aquí

let imagen = document.getElementById('imagen');
let boton = document.getElementById('btnCambiarImagen');

boton.addEventListener('click', function () {
  imagen.src = './imagen2.jpg';
});
