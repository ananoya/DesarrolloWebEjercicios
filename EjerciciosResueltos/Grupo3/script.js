// Ejercicio 01 - Buscar un Pokémon por nombre
// Tema: fetch GET básico + input + renderizado
/*
Consigna:
Al hacer click en el botón, obtener el valor del input y realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon/{nombre}

Mostrar en #resultado:
- nombre del Pokémon
- ID
- imagen frontal: sprites.front_default

Validaciones:
- Si el input está vacío, mostrar "Ingrese un nombre de Pokémon".
- Si el Pokémon no existe, mostrar "Pokémon no encontrado".

Objetivo:
Practicar fetch, async/await, captura de errores y manipulación del DOM.
*/

// ///// Resolución ejercicio1:

// con # identifico las etiquetas del html por ID
const inputNombre= document.querySelector("#pokemonInput");
const botonNombre = document.querySelector("#btnBuscarNombre");
const resultadoNombre = document.querySelector("#resultadoNombre");

//cuando se haga click en el boton, ejecutar buscarPokemon
botonNombre.addEventListener("click", buscarPokemonNombre);

//async xq es una consulta a internet
async function buscarPokemonNombre() {
    const nombre = inputNombre.value.toLowerCase().trim();

    //valida que no este vacio
    if (nombre === "") {
        //innerHTML = cambia lo que hay dentro del div
        resultadoNombre.innerHTML = `Ingrese un nombre de Pokémon`;
        return;
    }

    try {
        const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`);
        //ok = cod rta 200
        if (!respuesta.ok) {
            resultadoNombre.innerHTML = "Pokémon no encontrado";
            return;
        }

        const data = await respuesta.json();

        resultadoNombre.innerHTML = `
            <h2>${data.name}</h2>
            <p>ID: ${data.id}</p>
            <img src="${data.sprites.front_default}" alt="${data.name}">
        `;

    } catch (error) {
        resultadoNombre.innerHTML = "Ocurrió un error al buscar el Pokémon";
    }
}



// ///// Resolucion ejercicio2
// Ejercicio 02 - Buscar un Pokémon por ID
// Tema: fetch GET con parámetro numérico
/*
HTML sugerido:
<input type="number" id="pokemonId" placeholder="Ej: 25">
<button id="btnBuscar">Buscar por ID</button>
<div id="resultado"></div>

Consigna:
Al hacer click, realizar una petición GET a:
https://pokeapi.co/api/v2/pokemon/{id}

Mostrar:
- nombre
- altura
- peso
- imagen frontal

Validaciones:
- El ID no puede estar vacío.
- El ID debe ser mayor a 0.
- Si no existe, mostrar un mensaje de error.

Objetivo:
Trabajar con inputs numéricos, endpoint dinámico y respuesta JSON.
*/

// Resolución del alumno:

const inputId = document.querySelector("#pokemonId");
const botonId = document.querySelector("#btnBuscarId");
const resultadoId = document.querySelector("#resultadoId");

//cuando se haga click en el boton, ejecutar buscarPokemon
botonId.addEventListener("click", buscarPokemonId);

//async xq es una consulta a internet
async function buscarPokemonId() {
    const id = inputId.value.trim();

    //valida que no este vacio
    if (id === "") {
        //innerHTML = cambia lo que hay dentro del div
        resultadoId.innerHTML = "Ingrese un id de Pokémon";
        return;
    }

    try {
        const respuestaId = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        //ok = cod rta 200
        if (!respuestaId.ok) {
            resultadoId.innerHTML = "Pokémon no encontrado";
            return;
        }

        const data = await respuestaId.json();

        resultadoId.innerHTML = `
            <h2>Nombre pokemon: ${data.name}</h2>
            <p>Altura: ${data.height}</p>
            <p>Peso: ${data.weight}</p>
            <img src="${data.sprites.front_default}" alt="${data.name}">
        `;

    } catch (error) {
        resultado.innerHTML = "Ocurrió un error al buscar el Pokémon";
    }
}


// ///// Resolucion ejercicio 7
/*
Ejercicio 07 - Contador de caracteres

Tema principal:
input event, strings, length

HTML base sugerido:
<textarea id="comentario" placeholder="Escriba un comentario"></textarea>
<p id="cantidad">Caracteres: 0</p>

Consigna:
Actualizar en tiempo real la cantidad de caracteres escritos en el textarea.
*/

const comentario = document.querySelector("#comentario");
const cantidad = document.querySelector("#cantidad");
//evento que se dispara cada que el usuario escribe, borra o pega texto : "input"
comentario.addEventListener("input", actualizarContador)

function actualizarContador(){
    const caracteres = comentario.value.length
    //let caracteresSinEspacio = comentario.value.replace(" ", "").length
    cantidad.innerHTML = `<p>Cantidad de caracteres: ${caracteres}</p>`
}



// ///// Resolucion ejercicio 14
/*
Ejercicio 14 - Sumar dos números

Tema principal:
inputs numéricos, parseInt/Number

HTML base sugerido:
<input type="number" id="num1" placeholder="Número 1">
<input type="number" id="num2" placeholder="Número 2">
<button id="btnSumar">Sumar</button>
<p id="resultado"></p>

Consigna:
Sumar ambos números y mostrar el resultado en pantalla.
*/

const numero1 = document.querySelector("#num1")
const numero2 = document.querySelector("#num2")
const botonSumar = document.querySelector("#btnSumar")
const resultadoSuma = document.querySelector("#resultadoSuma")

// escucha el click
botonSumar.addEventListener("click", sumar)

function sumar(){
    console.log("click")
    const valor1 = Number(numero1.value)
    const valor2 = Number(numero2.value)
    const suma = valor1 + valor2
    resultadoSuma.innerHTML = `
    <p>El resultado es: ${suma}</p>`
}


// //// ejercicio 27
/*
Ejercicio 27 - Mostrar productos con precio

Tema principal:
arrays de objetos, renderizado

HTML base sugerido:
<div id="productos"></div>

Datos:
const productos = [
  { nombre: "Mouse", precio: 5000 },
  { nombre: "Teclado", precio: 12000 },
  { nombre: "Monitor", precio: 90000 }
];

Consigna:
Mostrar cada producto con su nombre y precio dentro del contenedor.
*/


// Resolver a partir de aquí


// capturo el div donde los voy a mostrar
const contenedorProductos = document.querySelector("#contenedorProductos")
const btnMostrarTodos = document.querySelector("#btnMostrarTodos")

// creo el array
const productos = [
  { nombre: "Mouse", precio: 5000 },
  { nombre: "Teclado", precio: 12000 },
  { nombre: "Monitor", precio: 90000 },
  { nombre: "Cable USB", precio: 3000 }
];

btnMostrarTodos.addEventListener("click", mostrarTodosProductos)
//func para mostrar todos los productos
function mostrarTodosProductos(){
    contenedorProductos.innerHTML = ""
    // recorro el array 
    for (let i = 0; i < productos.length; i++){
    var nombre = productos[i].nombre 
    var precio = productos[i].precio
    
    contenedorProductos.innerHTML += `<p>producto: ${nombre} - precio: ${precio}</p>`
}}


/*
Ejercicio 28 - Filtrar productos baratos

Tema principal:
filter, objetos, DOM

HTML base sugerido:
<ul id="listaProductos"></ul>

Datos:
const productos = [
  { nombre: "Mouse", precio: 5000 },
  { nombre: "Teclado", precio: 12000 },
  { nombre: "Monitor", precio: 90000 },
  { nombre: "Cable USB", precio: 3000 }
];

Consigna:
Mostrar solo los productos cuyo precio sea menor a 10000.
*/



const btnFiltrarBaratos = document.querySelector("#btnFiltrarBaratos")
btnFiltrarBaratos.addEventListener("click", filtrarBaratos)

function filtrarBaratos(){
    contenedorProductos.innerHTML = ""

    //con filter retorno un nuevo array "filtroBaratos" con los productos con precio < 10000 
    const filtroBaratos = productos.filter(function(producto){
        return producto.precio < 10000
    })
    //recorro este nuevo array y muestro en el contenedor 
    for (let i = 0; i < filtroBaratos.length ; i++){
        contenedorProductos.innerHTML += `<p>producto: ${filtroBaratos[i].nombre} - precio: ${filtroBaratos[i].precio}</p>`
    }
}





 /*
Ejercicio 29 - Selector de color de fondo

Tema principal:
input type color, style

HTML base sugerido:
<input type="color" id="colorFondo">
<div id="caja">Caja con color dinámico</div>

Consigna:
Cuando el usuario seleccione un color, aplicarlo como background-color de la caja.
*/

// uso la const contenedorProductos creada para el 27


//esto es el elemento html. 
//colorFondo.value es el color seleccionado
const colorFondo = document.querySelector("#colorFondo")
colorFondo.addEventListener("input", cambiarColor)

function cambiarColor(){
    contenedorProductos.style.backgroundColor = colorFondo.value

}

// ///// ejercicio 49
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
Al hacer click, agregar el producto al carrito y donactualizar el total.
*/

//capturo los elementos hmtl
const productosCarrito = document.querySelector("#productosCarrito")
const carrito = document.querySelector("#carrito")
const totalCarrito = document.querySelector("#totalCarrito")

const arrayProdCarrito = [
  { nombre: "Mouse", precio: 5000 },
  { nombre: "Teclado", precio: 12000 },
  { nombre: "Monitor", precio: 90000 },
  { nombre: "Cable USB", precio: 3000 }
];

const arrayCarrito = []

for (let i = 0; i < arrayProdCarrito.length; i++ ){
    var nombre = arrayProdCarrito[i].nombre
    var precio = arrayProdCarrito[i].precio

    productosCarrito.innerHTML += `
    <p>
        producto: ${nombre} - $${precio}
        <button onclick="agregarAlCarrito(${i})">Agregar</button>
    </p>`
}

function agregarAlCarrito(indice) {
    const producto = arrayProdCarrito[indice]

    // push va agregando elementos al array
    arrayCarrito.push(producto)
    carrito.innerHTML = ""

    let total = 0

    for (let i = 0; i < arrayCarrito.length; i++){
        carrito.innerHTML += `
        <li>${arrayCarrito[i].nombre} - $${arrayCarrito[i].precio} 
        </li>`
        total += arrayCarrito[i].precio
    }
    totalCarrito.innerHTML = `Total: $${total}`
}

// ///// ejercicio 50
/* - permitir agg items al array, renderizarlos en una lista
- cada li tiene que tener un boton eliminar
- al tocar eliminar:
    . lo saca de pantalla 
    . lo elimina del array
- no permitir agg item vacio
*/
 
const inputItem = document.querySelector("#inputItem")
const listaItems = document.querySelector("#listaItems")
const btnAgregarItem = document.querySelector("#btnAgregarItem")

btnAgregarItem.addEventListener("click", agregarItem)
//array de items
const items = []

//func que agrega item al array
function agregarItem(){
    // FALTA VALIDAR Q NO ESTE VACIO
    // 
    //
    //
    //
    var item = inputItem.value
    items.push(item)
    mostrarItems()
}

function mostrarItems(){
    listaItems.innerHTML = ""

    for (let i = 0 ; i < items.length ; i++ ){
    const itemLista = items[i] 
    listaItems.innerHTML += `
    <li>${itemLista}</li>
    `}

}















