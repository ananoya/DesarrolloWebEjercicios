'use strict';

const provinciasLista = [
    'Santa Fe',
    'Córdoba',
    'Buenos Aires',
    'Mendoza'
];

const provincias = document.querySelector('#provincias');

const opcionInicial = document.createElement('option');
opcionInicial.textContent = 'Seleccione una provincia';
opcionInicial.value = '';
provincias.appendChild(opcionInicial);

provinciasLista.forEach(provincia => {

    const opcion = document.createElement('option');

    opcion.textContent = provincia;
    opcion.value = provincia;

    provincias.appendChild(opcion);

});