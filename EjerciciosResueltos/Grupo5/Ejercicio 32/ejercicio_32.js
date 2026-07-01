/*
Ejercicio 32 - Confirmar contraseña

Tema principal:
formularios, comparación de strings

HTML base sugerido:
<input type="password" id="pass1" placeholder="Contraseña">
<input type="password" id="pass2" placeholder="Repetir contraseña">
<button id="btnComparar">Comparar</button>
<p id="resultado"></p>

Consigna:
Verificar que ambas contraseñas sean iguales y que no estén vacías.
*/

'use strict';


const pass1 = document.getElementById("pass1");
const pass2 = document.getElementById("pass2");
const btnComparar = document.getElementById("btnComparar");
const resultado = document.getElementById("resultado");

btnComparar.addEventListener("click", function () {
    if (pass1.value === "" || pass2.value === "") {
        resultado.textContent = "Las contraseñas no pueden estar vacías.";
    } else if (pass1.value === pass2.value) {
        resultado.textContent = "Las contraseñas coinciden.";
    } else {
        resultado.textContent = "Las contraseñas no coinciden.";
    }
});