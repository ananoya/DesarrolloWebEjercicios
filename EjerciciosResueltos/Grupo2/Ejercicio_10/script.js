'use strict';

const formulario = document.querySelector('#formulario');
const usuario = document.querySelector('#usuario');
const email = document.querySelector('#email');
const error = document.querySelector('#error');

formulario.addEventListener('submit', validarFormulario);

function validarFormulario(event) {

    event.preventDefault();

    error.textContent = '';

    if (usuario.value.trim() === '') {

        error.style.color = 'red';
        error.textContent = 'El usuario es obligatorio';
        return;

    }

    if (email.value.trim() === '') {

        error.style.color = 'red';
        error.textContent = 'El email es obligatorio';
        return;

    }

    if (!email.value.includes('@')) {

        error.style.color = 'red';
        error.textContent = 'El email debe contener @';
        return;

    }

    error.style.color = 'green';
    error.textContent = 'Formulario enviado correctamente';

}