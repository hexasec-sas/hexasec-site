/* HexaSec v2 · saludo de HexaBot en la portada y botones que abren el chat */
(() => {
  'use strict';
  const out = document.querySelector('[data-typed]');
  let lines = [
    'Hola, soy HexaBot. Bienvenido a HexaSec.',
    'Somos expertos en ciberseguridad y auditoría interna en Colombia.',
    '¿Tienes alguna inquietud? Estoy aquí para responderte.'
  ];
  if ((document.documentElement.lang || '').startsWith('en')) lines = [
    'Hi, I am HexaBot. Welcome to HexaSec.',
    'We are cybersecurity and internal audit experts in Colombia.',
    'Any questions? I am here to help.'
  ];
  if (out) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) out.textContent = lines[2];
    else {
      let line = 0, n = 0;
      const tick = () => {
        const full = lines[line];
        if (n < full.length) { n += 1; out.textContent = full.slice(0, n); setTimeout(tick, 38); }
        else setTimeout(() => { line = (line + 1) % lines.length; n = 0; tick(); }, 2200);
      };
      setTimeout(tick, 900);
    }
  }
  document.querySelectorAll('[data-open-bot]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const toggle = document.getElementById('hexabot-toggle');
      if (!toggle) return;
      e.preventDefault();
      if (toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
    });
  });
  document.querySelectorAll('[data-open-gap]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (typeof window.openGapModal !== 'function') return;
      e.preventDefault();
      window.openGapModal();
    });
  });
})();
