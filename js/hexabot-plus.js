/* HexaSec v2 · sugerencias rápidas para HexaBot.
   Muestra preguntas frecuentes bajo el saludo; al tocar una, la envía.
   Se ocultan cuando la persona escribe su primer mensaje y vuelven con «Nueva conversación». */
(() => {
  'use strict';
  const widget = document.getElementById('hexabot-widget');
  const panel = document.getElementById('hexabot-panel');
  const form = document.getElementById('hexabot-form');
  const input = document.getElementById('hexabot-input');
  const log = document.getElementById('hexabot-messages');
  if (!widget || !panel || !form || !input || !log) return;
  const EN = (widget.dataset.lang || document.documentElement.lang || '').startsWith('en');
  const items = EN ? [
    'What is ISO/IEC 27001?',
    'Do you offer ISO/IEC 42001 audits?',
    'How does the GAP assessment work?',
    'I would like a proposal'
  ] : [
    '¿Qué es ISO/IEC 27001?',
    '¿Hacen auditoría ISO/IEC 42001?',
    '¿Cómo funciona el diagnóstico GAP?',
    'Quiero una propuesta'
  ];
  const box = document.createElement('div');
  box.className = 'hexabot-chips';
  box.setAttribute('role', 'group');
  box.setAttribute('aria-label', EN ? 'Suggested questions' : 'Preguntas sugeridas');
  items.forEach((q) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = q;
    b.addEventListener('click', () => {
      input.value = q;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      if (typeof form.requestSubmit === 'function') form.requestSubmit();
      else form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    box.appendChild(b);
  });
  form.parentNode.insertBefore(box, form);
  const sync = () => { box.hidden = !!log.querySelector('.hexabot-message--user'); };
  new MutationObserver(sync).observe(log, { childList: true, subtree: true });
  sync();
})();
