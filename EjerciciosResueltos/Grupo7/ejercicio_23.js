/*
Ejercicio 23 - Contar palabras

Tema principal:
strings, split, trim

HTML base sugerido:
<textarea id="texto" placeholder="Ingrese una frase"></textarea>
<button id="btnContar">Contar palabras</button>
<p id="resultado"></p>

Consigna:
Contar cuántas palabras tiene el texto ingresado.
Evitar contar espacios vacíos como palabras.
*/

'use strict';

// Resolver a partir de aquí

const texto = document.getElementById('texto');
const btnContar = document.getElementById('btnContar');
const resultado2 = document.getElementById('resultado2');

btnContar.addEventListener('click', () => {
    const contenido = texto.value.trim();

    if (contenido === '') {
        resultado2.textContent = 'Cantidad de palabras: 0';
        return;
    }

    const palabras = contenido.split(/\s+/);

    resultado2.textContent = `Cantidad de palabras: ${palabras.length}`;
});
