/*
Ejercicio 31 - Validar contraseña

Tema principal:
strings, length, validación

HTML base sugerido:
<input type="password" id="password" placeholder="Contraseña">
<button id="btnValidar">Validar</button>
<p id="resultado"></p>

Consigna:
Validar que la contraseña tenga al menos 8 caracteres.
Mostrar un mensaje de éxito o error según corresponda.
*/

'use strict';

// Resolver a partir de aquí

const password = document.getElementById("password");
const btnValidar = document.getElementById("btnValidar");
const resultado = document.getElementById("resultado");

btnValidar.addEventListener("click", function () {

    if (password.value.length >= 8) {
        resultado.textContent = "Contraseña válida.";
    } else {
        resultado.textContent = "La contraseña debe tener al menos 8 caracteres.";
    }

});