// Envía el formulario de contacto por WhatsApp.
// El número destino está en el atributo data-whatsapp del <form id="form-contacto">
// (formato internacional sin "+" ni espacios, p. ej. 521234567890).
(function () {
  var form = document.getElementById('form-contacto');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!form.reportValidity()) return;

    var datos = new FormData(form);
    var valor = function (campo) { return String(datos.get(campo) || '').trim(); };

    var mensaje = [
      'Hola DAQ, me gustaría solicitar un presupuesto.',
      '',
      '*Nombre:* ' + valor('nombre'),
      '*Contacto:* ' + valor('contacto'),
      '*Proyecto:* ' + valor('mensaje')
    ].join('\n');

    var url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(mensaje);
    window.open(url, '_blank', 'noopener');
  });
})();
