/*
Ejercicio 06 - Cambiar estilos desde JavaScript

Tema principal:
style, clases opcionales, eventos

HTML base sugerido:
<p id="parrafo">Este texto cambiará de estilo.</p>
<button id="btnEstilo">Aplicar estilo</button>

Consigna:
Al hacer click, aplicar al párrafo:
color blanco, fondo azul oscuro, padding de 10px y border-radius de 8px.
*/

'use strict';

// Resolver a partir de aquí

const parrafo= document.getElementById("parrafo1");
const BtnEstilo= document.getElementById("BtnEstilo1");

BtnEstilo.addEventListener("click",function(){
    parrafo.style.color="White";
    parrafo.style.backgroundColor= "Darkblue";
    parrafo.style.padding= "10px";
    parrafo.style.borderRadius= "8px";
});
