/*
Ejercicio 30 - Seleccionar una opción

Tema principal:
select, value, change

HTML base sugerido:
<select id="lenguaje">
  <option value="">Seleccione un lenguaje</option>
  <option value="HTML">HTML</option>
  <option value="CSS">CSS</option>
  <option value="JavaScript">JavaScript</option>
</select>
<p id="resultado"></p>

Consigna:
Al cambiar la opción, mostrar "Seleccionaste: X".
Si no selecciona nada, mostrar "Debe seleccionar una opción".
*/

'use strict';

// Resolver a partir de aquí

const lenguaje = document.getElementById("lenguaje");
const resultado = document.getElementById("resultado");

lenguaje.addEventListener("change", function () {

    if (lenguaje.value === "") {
        resultado.textContent = "Debe seleccionar una opción.";
    } else {
        resultado.textContent = "Seleccionaste: " + lenguaje.value;
    }

});