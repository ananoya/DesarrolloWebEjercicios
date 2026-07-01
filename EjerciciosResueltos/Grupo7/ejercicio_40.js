/*
Ejercicio 40 - Calcular total del carrito

Tema principal:
arrays de objetos, reduce, DOM

HTML base sugerido:
<p id="total"></p>

Datos:
const carrito = [
  { producto: "Mouse", precio: 5000, cantidad: 2 },
  { producto: "Teclado", precio: 12000, cantidad: 1 },
  { producto: "Cable", precio: 3000, cantidad: 3 }
];

Consigna:
Calcular el total del carrito considerando precio por cantidad.
Mostrar el total en pantalla.
*/

'use strict';

// Resolver a partir de aquí

const carrito = [
  { producto: "Mouse", precio: 5000, cantidad: 2 },
  { producto: "Teclado", precio: 12000, cantidad: 1 },
  { producto: "Cable", precio: 3000, cantidad: 3 }
];

const total = carrito.reduce((acumulador, item) => {
    return acumulador + (item.precio * item.cantidad);
}, 0);

document.getElementById('total').textContent = `Total: $${total}`;
