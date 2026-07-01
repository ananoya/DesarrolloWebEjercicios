/*
Ejercicio 35 - Tabla dinámica de alumnos

Tema principal:
arrays de objetos, tabla HTML

HTML base sugerido:
<table border="1">
  <thead>
    <tr><th>Nombre</th><th>Nota</th></tr>
  </thead>
  <tbody id="tablaAlumnos"></tbody>
</table>

Datos:
const alumnos = [
  { nombre: "Ana", nota: 9 },
  { nombre: "Luis", nota: 6 },
  { nombre: "Marta", nota: 10 }
];

Consigna:
Renderizar una fila de tabla por cada alumno.
*/

'use strict';

const alumnos = [
  { nombre: "Ana", nota: 9 },
  { nombre: "Luis", nota: 6 },
  { nombre: "Marta", nota: 10 }
];

const tbody = document.getElementById('tablaAlumnos');

for (let i = 0; i < alumnos.length; i++) {
  const fila = document.createElement('tr');

  const celdaNombre = document.createElement('td');
  celdaNombre.textContent = alumnos[i].nombre;

  const celdaNota = document.createElement('td');
  celdaNota.textContent = alumnos[i].nota;

  fila.appendChild(celdaNombre);
  fila.appendChild(celdaNota);

  tbody.appendChild(fila);
}



