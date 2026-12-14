/* ==========================================================================
   CLAVE DE DUERO · Interacciones
   1. Menú del móvil   2. Sombra de la cabecera   3. Formulario "Avísame"
   No hace falta tocar este archivo para cambiar textos.
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Menú del móvil ---------- */
  var boton = document.querySelector('.menu-boton');
  var menu = document.getElementById('menu');

  if (boton && menu) {
    var textoBoton = boton.querySelector('.menu-boton__texto');

    var abrir = function (abierto) {
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
      menu.classList.toggle('abierto', abierto);
      if (textoBoton) textoBoton.textContent = abierto ? 'Cerrar' : 'Menú';
    };

    boton.addEventListener('click', function () {
      abrir(boton.getAttribute('aria-expanded') !== 'true');
    });

    // Al pulsar un enlace del menú, se cierra
    menu.addEventListener('click', function (e) {
      if (e.target.closest('a')) abrir(false);
    });

    // Tecla Escape: cierra y devuelve el foco al botón
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && boton.getAttribute('aria-expanded') === 'true') {
        abrir(false);
        boton.focus();
      }
    });

    // Clic fuera del menú: se cierra
    document.addEventListener('click', function (e) {
      if (boton.getAttribute('aria-expanded') === 'true' && !e.target.closest('.cabecera')) abrir(false);
    });

    // Si se agranda la ventana hasta escritorio, se reinicia
    window.matchMedia('(min-width: 960px)').addEventListener('change', function () { abrir(false); });
  }

  /* ---------- 2. Sombra de la cabecera al bajar ---------- */
  var cabecera = document.querySelector('.cabecera');
  if (cabecera) {
    var revisar = function () { cabecera.classList.toggle('con-sombra', window.scrollY > 8); };
    window.addEventListener('scroll', revisar, { passive: true });
    revisar();
  }

  /* ---------- 3. Formulario "Avísame" (Netlify Forms) ---------- */
  var form = document.querySelector('form[name="avisame"]');
  if (!form) return;

  var correo = form.querySelector('#correo');
  var casilla = form.querySelector('#privacidad');
  var gracias = document.getElementById('gracias');
  var aviso = document.getElementById('aviso-envio');
  var enviar = form.querySelector('button[type="submit"]');

  // Usamos nuestros propios mensajes de error, en español y accesibles
  form.noValidate = true;

  var mostrarError = function (campo, mensaje) {
    var error = document.getElementById(campo.id + '-error');
    if (mensaje) {
      campo.setAttribute('aria-invalid', 'true');
      error.textContent = mensaje;
      error.hidden = false;
    } else {
      campo.removeAttribute('aria-invalid');
      error.textContent = '';
      error.hidden = true;
    }
  };

  var validar = function () {
    var ok = true;
    var primero = null;

    if (correo.validity.valueMissing) {
      mostrarError(correo, 'Escribe tu correo electrónico.');
    } else if (!correo.validity.valid) {
      mostrarError(correo, 'Revisa el correo: debe tener la forma nombre@correo.com.');
    } else {
      mostrarError(correo, null);
    }
    if (!correo.validity.valid) { ok = false; primero = correo; }

    if (!casilla.checked) {
      mostrarError(casilla, 'Para avisarte necesitamos que aceptes la política de privacidad.');
      ok = false; primero = primero || casilla;
    } else {
      mostrarError(casilla, null);
    }

    if (primero) primero.focus();
    return ok;
  };

  // El error se quita mientras se escribe (no al salir del campo, para que
  // la página no "salte" justo cuando se pulsa la casilla de debajo)
  correo.addEventListener('input', function () {
    if (correo.validity.valid) mostrarError(correo, null);
  });
  casilla.addEventListener('change', function () {
    if (casilla.checked) mostrarError(casilla, null);
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    aviso.hidden = true;
    if (!validar()) return;

    enviar.disabled = true;
    enviar.textContent = 'Enviando…';

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    })
      .then(function (respuesta) {
        if (!respuesta.ok) throw new Error('Error ' + respuesta.status);
        form.hidden = true;
        gracias.hidden = false;
        gracias.focus();
      })
      .catch(function () {
        aviso.innerHTML = 'No hemos podido enviar tu correo. Inténtalo de nuevo en un momento o escríbenos a <a href="mailto:clavededuero@gmail.com">clavededuero@gmail.com</a>.';
        aviso.hidden = false;
        enviar.disabled = false;
        enviar.textContent = 'Avísame';
      });
  });
})();
