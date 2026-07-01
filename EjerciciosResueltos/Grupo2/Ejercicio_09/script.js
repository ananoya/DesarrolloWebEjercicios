'use strict';

const personas = [
    { nombre: "Lucía", edad: 22 },
    { nombre: "Mateo", edad: 19 },
    { nombre: "Sofía", edad: 25 }
];

const contenedor = document.querySelector('#contenedorPersonas');

personas.forEach(persona => {

    contenedor.innerHTML += `
        <div class="tarjeta">
            <h2>${persona.nombre}</h2>
            <p>Edad: ${persona.edad} años</p>
        </div>
    `;

});