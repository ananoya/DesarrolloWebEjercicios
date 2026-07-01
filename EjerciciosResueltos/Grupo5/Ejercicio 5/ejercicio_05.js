/*
Ejercicio 05 - Contador con botones

Tema principal:
estado, eventos, números

HTML base sugerido:
<h2 id="contador">0</h2>
<button id="btnSumar">Sumar</button>
<button id="btnRestar">Restar</button>
<button id="btnReiniciar">Reiniciar</button>

Consigna:
Crear un contador que permita sumar, restar y reiniciar.
El valor debe mostrarse siempre dentro del h2.
*/

'use strict';

// Resolver a partir de aquí
'use strict';

let valorContador = 0;

const txtContador = document.getElementById("contador");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");
const btnReiniciar = document.getElementById("btnReiniciar");

const actualizarPantalla = () => {
    txtContador.textContent = valorContador;
};

btnSumar.addEventListener("click", () => {
    valorContador++; // Incrementa en 1
    actualizarPantalla();
});

btnRestar.addEventListener("click", () => {
    valorContador--; // Decrementa en 1
    actualizarPantalla();
});

btnReiniciar.addEventListener("click", () => {
    valorContador = 0; // Vuelve a cero
    actualizarPantalla();
});