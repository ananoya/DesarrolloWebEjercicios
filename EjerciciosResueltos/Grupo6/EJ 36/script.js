/*
Ejercicio 36 - Resaltar alumnos aprobados

Tema principal:
condicionales, renderizado, clases

HTML base sugerido:
<ul id="listaAlumnos"></ul>

CSS sugerido:
.aprobado { color: green; font-weight: bold; }
.desaprobado { color: red; }

Datos:
const alumnos = [
  { nombre: "Ana", nota: 9 },
  { nombre: "Luis", nota: 4 },
  { nombre: "Marta", nota: 7 }
];

Consigna:
Mostrar los alumnos en una lista.
Si la nota es 6 o más, aplicar clase aprobado.
Si es menor a 6, aplicar clase desaprobado.
*/

// Resolver a partir de aquí

'use strict'; 
 
var alumnos = [ 
 { nombre: 'Ana', nota: 9 }, 
 { nombre: 'Luis', nota: 4 }, 
 { nombre: 'Marta', nota: 7 } 
]; 
 
var listaAlumnos = document.getElementById('listaAlumnos'); 
 
alumnos.forEach(function(alumno) { 
   var li = document.createElement('li'); 
   li.textContent = `${alumno.nombre}: ${alumno.nota}`; 

   li.className = alumno.nota >= 6 ? 'aprobado' : 'desaprobado'; 
 
   listaAlumnos.appendChild(li);
}); 