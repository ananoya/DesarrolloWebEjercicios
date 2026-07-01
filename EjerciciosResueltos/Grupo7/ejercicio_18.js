/*
Ejercicio 18 - Alternar clase CSS

Tema principal:
classList.toggle, eventos

HTML base sugerido:
<div id="caja">Caja</div>
<button id="btnAlternar">Alternar clase</button>

CSS sugerido:
.activa { background-color: green; color: white; }

Consigna:
Al hacer click, alternar la clase activa en la caja.
*/

'use strict';

// Resolver a partir de aquí

const caja = document.getElementById('caja');
const btnAlternar = document.getElementById('btnAlternar');

btnAlternar.addEventListener('click', () => {
    caja.classList.toggle('activa');
});