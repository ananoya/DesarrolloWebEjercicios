/*
Ejercicio 33 - Checkbox de términos

Tema principal:
checked, validación

HTML base sugerido:
<input type="checkbox" id="terminos">
<label for="terminos">Acepto los términos</label>
<button id="btnContinuar">Continuar</button>
<p id="resultado"></p>

Consigna:
Si el checkbox está marcado, mostrar "Puede continuar".
Si no está marcado, mostrar "Debe aceptar los términos".
*/

'use strict';

// Resolver a partir de aquí

const terminos = document.getElementById('terminos');
const btnContinuar = document.getElementById('btnContinuar');
const resultado = document.getElementById('resultado');

btnContinuar.addEventListener('click', () => {
    if (terminos.checked) {
        resultado.textContent = 'Puede continuar';
    } else {
        resultado.textContent = 'Debe aceptar los términos';
    }
});
