/*
Ejercicio 13 - Verificar si un número es par

Tema principal:
number, módulo, condicionales

HTML base sugerido:
<input type="number" id="numero" placeholder="Ingrese un número">
<button id="btnVerificar">Verificar</button>
<p id="resultado"></p>

Consigna:
Indicar si el número ingresado es par o impar.
*/

'use strict';

// Resolver a partir de aquí

const numero = document.getElementById('numero');
const btnVerificar = document.getElementById('btnVerificar');
const resultado = document.getElementById('resultado');

btnVerificar.addEventListener('click', () => {
  const valor = Number(numero.value);
  
  if (valor % 2 === 0) {
    resultado.textContent = 'El número es par.';
  } else {
    resultado.textContent = 'El número es impar.';
  }
});
