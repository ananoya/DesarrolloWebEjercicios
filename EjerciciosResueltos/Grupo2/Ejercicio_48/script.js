'use strict';

const comentario = document.querySelector('#comentario');
const contador = document.querySelector('#contador');
const error = document.querySelector('#error');

comentario.addEventListener('input', controlarCaracteres);

function controlarCaracteres() {

    if (comentario.value.length > 100) {

        comentario.value = comentario.value.substring(0, 100);

        error.textContent = 'Máximo 100 caracteres permitidos';
        error.style.color = 'red';

    } else {

        error.textContent = '';

    }

    const restantes = 100 - comentario.value.length;

    contador.textContent =
        `Quedan ${restantes} caracteres`;

}