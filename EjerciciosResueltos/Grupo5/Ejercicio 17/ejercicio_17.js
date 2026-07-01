/*
Ejercicio 17 - Agregar clase CSS

Tema principal:
classList.add, eventos

HTML base sugerido:
<p id="mensaje">Mensaje importante</p>
<button id="btnDestacar">Destacar</button>

CSS sugerido:
.destacado { background-color: yellow; font-weight: bold; }

Consigna:
Al hacer click, agregar la clase destacado al párrafo.
*/

'use strict';

// Resolver a partir de aquí

const mensaje = document.getElementById("mensaje");
const btnDestacar = document.getElementById("btnDestacar");

btnDestacar.addEventListener("click", function () {
    mensaje.classList.add("destacado");
});