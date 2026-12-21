(() => {
const ref = new URLSearchParams(location.search).get('ref');
    const box = document.getElementById('referenceBox');
    if (ref) {
      document.getElementById('referenceValue').textContent = ref;
      box.hidden = false;
    } else {
      document.getElementById('thanksKicker').textContent = 'CONFIRMATION PAGE';
      document.getElementById('thanksTitle').textContent = 'This page confirms submitted requests.';
      document.getElementById('thanksLead').textContent = 'No submission reference was found in the URL. Please use the contact form to submit a request.';
      document.getElementById('thanksNote').textContent = 'If you just submitted the form and arrived here without a reference, contact us at admin@hexasecsas.com.';
    }
})();
