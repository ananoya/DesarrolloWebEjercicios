/*
Ejercicio 04 - Recorrer array y mostrarlo en pantalla

Tema principal:
arrays, forEach, renderizado

HTML base sugerido:
<ul id="listaProductos"></ul>

Datos:
const productos = ["Mouse", "Teclado", "Monitor", "Notebook"];

Consigna:
Recorrer el array y mostrar cada producto como un li dentro de la lista.
*/

'use strict';

// Resolver a partir de aquí
'use strict';

const productos = ["Mouse", "Teclado", "Monitor", "Notebook"];

const listaProductos = document.getElementById("listaProductos");

productos.forEach(producto => {
    const li = document.createElement("li");
    li.textContent = producto;
    listaProductos.appendChild(li);
});