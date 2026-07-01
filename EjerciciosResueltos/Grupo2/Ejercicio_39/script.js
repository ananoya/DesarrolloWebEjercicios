'use strict';

const lenguajes = ['HTML', 'CSS'];

const nuevoLenguaje = document.querySelector('#nuevoLenguaje');
const btnAgregar = document.querySelector('#btnAgregar');
const listaLenguajes = document.querySelector('#listaLenguajes');
const mensaje = document.querySelector('#mensaje');

btnAgregar.addEventListener('click', agregarLenguaje);

renderizarLenguajes();

function agregarLenguaje() {

    const lenguaje = nuevoLenguaje.value.trim();

    if (lenguaje === '') {

        mensaje.textContent = 'Ingrese un lenguaje';
        mensaje.style.color = 'red';

        return;
    }

    lenguajes.push(lenguaje);

    mensaje.textContent = 'Lenguaje agregado correctamente';
    mensaje.style.color = 'green';

    renderizarLenguajes();

    nuevoLenguaje.value = '';

}

function renderizarLenguajes() {

    listaLenguajes.innerHTML = '';

    lenguajes.forEach(lenguaje => {

        listaLenguajes.innerHTML += `
            <li>${lenguaje}</li>
        `;

    });

}