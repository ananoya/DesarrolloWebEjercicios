/*
Ejercicio 41 - Formulario de contacto completo

Tema principal:
submit, validaciones múltiples

HTML base sugerido:
<form id="contacto">
  <input type="text" id="nombre" placeholder="Nombre">
  <input type="email" id="email" placeholder="Email">
  <textarea id="mensaje" placeholder="Mensaje"></textarea>
  <button type="submit">Enviar</button>
</form>
<p id="respuesta"></p>

Consigna:
Validar que ningún campo esté vacío.
Validar que el email contenga @.
Validar que el mensaje tenga al menos 10 caracteres.
Mostrar mensajes de error o éxito según corresponda.
*/

'use strict';

// Resolver a partir de aquí

const contacto = document.getElementById('contacto');
const nombre = document.getElementById('nombre');
const email = document.getElementById('email');
const mensaje = document.getElementById('mensaje');
const respuesta = document.getElementById('respuesta');

contacto.addEventListener('submit', function(event) {
  event.preventDefault(); 

  const valorNombre = nombre.value.trim();
  const valorEmail = email.value.trim();
  const valorMensaje = mensaje.value.trim();

  if (valorNombre === '' || valorEmail === '' || valorMensaje === '') {
    respuesta.textContent = 'Todos los campos son obligatorios.';
  } else if (!valorEmail.includes('@')) {
    respuesta.textContent = 'El email debe contener @.';
  } else if (valorMensaje.length < 10) {
    respuesta.textContent = 'El mensaje debe tener al menos 10 caracteres.';
  } else {
    respuesta.textContent = 'Formulario enviado correctamente.';
  }
});
