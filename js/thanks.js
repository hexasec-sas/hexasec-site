(() => {
const ref = new URLSearchParams(location.search).get('ref');
    const box = document.getElementById('referenceBox');
    if (ref) {
      document.getElementById('referenceValue').textContent = ref;
      box.hidden = false;
    } else {
      document.getElementById('thanksKicker').textContent = 'PÁGINA DE CONFIRMACIÓN';
      document.getElementById('thanksTitle').textContent = 'Esta página confirma solicitudes enviadas.';
      document.getElementById('thanksLead').textContent = 'No encontramos una referencia de envío en la URL. Para registrar una solicitud, utiliza el formulario de contacto.';
      document.getElementById('thanksNote').textContent = 'Si acabas de enviar el formulario y llegaste aquí sin referencia, contáctanos en admin@hexasecsas.com.';
    }
})();
