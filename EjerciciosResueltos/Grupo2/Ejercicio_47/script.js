'use strict';

const titulo = document.querySelector('#titulo');
const preview = document.querySelector('#preview');

titulo.addEventListener('input', actualizarVista);

function actualizarVista() {

    if (titulo.value.trim() === '') {

        preview.textContent = 'Vista previa';

    } else {

        preview.textContent = titulo.value;

    }

}