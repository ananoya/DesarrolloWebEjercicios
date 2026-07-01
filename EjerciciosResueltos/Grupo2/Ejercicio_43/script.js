'use strict';

const categorias = ['HTML', 'CSS', 'JavaScript', 'DOM'];

const contenedorBotones = document.querySelector('#contenedorBotones');
const resultado = document.querySelector('#resultado');

categorias.forEach(categoria => {

    const boton = document.createElement('button');

    boton.textContent = categoria;

    boton.addEventListener('click', () => {

        resultado.textContent =
            `Seleccionaste la categoría: ${categoria}`;

    });

    contenedorBotones.appendChild(boton);

});