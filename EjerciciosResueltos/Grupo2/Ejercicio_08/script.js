'use strict';

const alumnos = [
    "Ana",
    "Bruno",
    "Carla",
    "Diego",
    "Elena",
    "Federico"
];

const busqueda = document.querySelector('#busqueda');
const resultado = document.querySelector('#resultado');

busqueda.addEventListener('input', filtrarAlumnos);

function filtrarAlumnos() {

    const texto = busqueda.value.toLowerCase();

    resultado.innerHTML = '';

    if (texto === '') {
        return;
    }

    const filtrados = alumnos.filter(alumno =>
        alumno.toLowerCase().includes(texto)
    );

    filtrados.forEach(alumno => {

        const li = document.createElement('li');
        li.textContent = alumno;

        resultado.appendChild(li);

    });

}