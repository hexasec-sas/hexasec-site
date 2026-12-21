/* HexaSec v2 · etiquetas «Nuevo» con fecha de vencimiento y letreros de servicios.
   Hasta NEW_UNTIL se muestra «Nuevo» (42001 y 9001). Desde esa fecha se quita en
   todas partes y el letrero del encabezado muestra servicios al azar, rotando. */
(() => {
  'use strict';
  const NEW_UNTIL = Date.parse('2027-04-03T00:00:00-05:00'); // 3 de abril de 2027, hora de Bogotá
  const isNew = Date.now() < NEW_UNTIL;
  window.HXNew = isNew;
  if (isNew) return;
  const EN = (document.documentElement.lang || '').startsWith('en');

  // Textos con alternativa para después de la fecha
  document.querySelectorAll('[data-after]').forEach((el) => { el.textContent = el.dataset.after; });
  document.querySelectorAll('[data-new-only]').forEach((el) => { el.remove(); });

  // Letrero del encabezado: servicios al azar, uno cada pocos segundos
  const tag = document.querySelector('[data-promo]');
  if (!tag) return;
  const items = EN ? [
    ['Free', 'GAP assessment in under 5 minutes'],
    ['ISO/IEC 27001', 'Internal audit and certification readiness'],
    ['ISO/IEC 42001', 'Internal audit for artificial intelligence'],
    ['ISO 9001', 'Quality management internal audit'],
    ['Cybersecurity', 'Vulnerability assessment with a remediation plan'],
    ['Training', 'Phishing prevention for your team']
  ] : [
    ['Gratis', 'Diagnóstico GAP en menos de 5 minutos'],
    ['ISO/IEC 27001', 'Auditoría interna y preparación para la certificación'],
    ['ISO/IEC 42001', 'Auditoría interna para inteligencia artificial'],
    ['ISO 9001', 'Auditoría interna de gestión de calidad'],
    ['Ciberseguridad', 'Análisis de vulnerabilidades con plan de remediación'],
    ['Capacitación', 'Prevención de phishing para tu equipo']
  ];
  for (let i = items.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [items[i], items[j]] = [items[j], items[i]]; }
  const b = document.createElement('b');
  const t = document.createElement('span');
  tag.replaceChildren(b, t);
  tag.setAttribute('aria-live', 'polite');
  let k = 0;
  const show = () => { b.textContent = items[k][0]; t.textContent = items[k][1]; };
  show();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  tag.style.transition = 'opacity .35s ease';
  setInterval(() => {
    if (document.hidden) return;
    tag.style.opacity = '0';
    setTimeout(() => { k = (k + 1) % items.length; show(); tag.style.opacity = '1'; }, 350);
  }, 5000);
})();
