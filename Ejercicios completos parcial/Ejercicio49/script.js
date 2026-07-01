/*
Ejercicio 49 - Mini carrito: agregar productos

Tema principal:
arrays, botones dinámicos, estado

HTML base sugerido:
<div id="productos"></div>
<ul id="carrito"></ul>
<p id="total">Total: $0</p>

Datos:
const productos = [
  { id: 1, nombre: "Mouse", precio: 5000 },
  { id: 2, nombre: "Teclado", precio: 12000 },
  { id: 3, nombre: "Auriculares", precio: 8000 }
];

Consigna:
Mostrar los productos con un botón "Agregar".
Al hacer click, agregar el producto al carrito y actualizar el total.
*/

'use strict';

// Resolver a partir de aquí

const productos = document.querySelector('#productos');
const listaCarrito = document.querySelector('#carrito');
const total = document.querySelector('#total');
const arrayProductos = [
  { id: 1, nombre: "Mouse", precio: 5000 },
  { id: 2, nombre: "Teclado", precio: 12000 },
  { id: 3, nombre: "Auriculares", precio: 8000 }
];
const arrayCarrito = [];

for (let i=0; i<arrayProductos.length; i++){

    var nombre= arrayProductos[i].nombre;
    var precio= arrayProductos[i].precio;

    productos.innerHTML +=`
    <p>
        ${nombre} - $${precio}
        <button onclick ='agregarProductosAlCarrito(${i})'>Agregar</button>
    </p>
    `
}

//funcion agregar cuadno se crea el evento.

    function agregarProductosAlCarrito(indice){
        const productoParaAgregar = arrayProductos[indice];

        arrayCarrito.push(productoParaAgregar);
        //listaCarrito.innerHTML= (""); //incializo la lista vacia 

        let totalIterado=0;

        for (let i =0; i<arrayCarrito.length; i++){
            listaCarrito.innerHTML += `
            <li> ${arrayCarrito[i].nombre} -
            $${arrayCarrito[i].precio}
            </li>
            `
        totalIterado += arrayCarrito[i].precio;
        }

        total.innerHTML = `Total = $${totalIterado}`;
    }
    