/* HexaSec v2 · Panal estilo Apple Watch
   Arrastre con inercia, lupa de ojo de pez, ajuste al hexágono más cercano,
   flechas, teclado y respeto por «reducir movimiento». Sin dependencias. */
(() => {
  'use strict';

  const ICONS = {
    shield: 'M12 3 4 6v6c0 4.5 3.4 8.2 8 9 4.6-.8 8-4.5 8-9V6zM9 12l2 2 4-4',
    search: 'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13M16 16l4.5 4.5M11 8v3.5',
    people: 'M9 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5a3 3 0 0 1 0 6M18 14c1.9.7 3 2.6 3 6',
    doc: 'M7 3h7l4 4v14H7zM14 3v4h4M10 12h5M10 16h5',
    chip: 'M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',
    badge: 'M12 3a6 6 0 1 0 0 12 6 6 0 0 0 0-12M9.5 9l1.8 1.8 3.5-3.5M8.5 14 7 22l5-3 5 3-1.5-8',
    gauge: 'M4 16a8 8 0 1 1 16 0M12 16l4-5',
    lock: 'M5 11h14v10H5zM8 11V8a4 4 0 0 1 8 0v3',
    key: 'M8 14a4 4 0 1 1 0-8 4 4 0 0 1 0 8M11 10h10M17 10v4M20 10v3',
    cloud: 'M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z',
    server: 'M4 4h16v6H4zM4 14h16v6H4zM8 7h.01M8 17h.01',
    eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6',
    wifi: 'M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01',
    file: 'M6 3h9l3 3v15H6zM9 13h6M9 17h4',
    refresh: 'M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7',
    bug: 'M8 8h8v8a4 4 0 0 1-8 0zM9 4l2 2M15 4l-2 2M4 12h4M16 12h4M4 18l4-2M20 18l-4-2',
    list: 'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
    user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8',
    box: 'M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10',
    settings: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6M19 12a7 7 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7 7 0 0 0-2-1.2L14 3h-4l-.5 2.6a7 7 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6A7 7 0 0 0 5 12c0 .4 0 .8.1 1.2l-2 1.6 2 3.4 2.4-1a7 7 0 0 0 2 1.2L10 21h4l.5-2.6a7 7 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2'
  };
  const HEX = 'M22 1 43 13v24L22 49 1 37V13z';
  const SVGNS = 'http://www.w3.org/2000/svg';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const EN = (document.documentElement.lang || '').startsWith('en');
  const T = EN
    ? { role: 'draggable honeycomb', prev: 'Previous', next: 'Next', hint: 'Drag the honeycomb, tap a hexagon or use the arrows' }
    : { role: 'panal desplazable', prev: 'Anterior', next: 'Siguiente', hint: 'Arrastra el panal, toca un hexágono o usa las flechas' };

  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const svg = (w, h, vb, attrs) => {
    const s = document.createElementNS(SVGNS, 'svg');
    s.setAttribute('viewBox', vb); s.setAttribute('aria-hidden', 'true');
    s.style.width = w + 'px'; s.style.height = h + 'px';
    Object.entries(attrs || {}).forEach(([k, v]) => s.setAttribute(k, v));
    return s;
  };
  const path = (d, attrs) => {
    const p = document.createElementNS(SVGNS, 'path');
    p.setAttribute('d', d);
    Object.entries(attrs || {}).forEach(([k, v]) => p.setAttribute(k, v));
    return p;
  };
  const logo = (size) => {
    const s = svg(size, size * 1.136, '0 0 44 50');
    s.append(path(HEX, { fill: '#0A192D' }), path('M15 14v22M29 14v22M15 25h14', { stroke: '#FFFFFF', 'stroke-width': '4.5' }),
      path('M22 4.5 39.5 14.5v21L22 45.5 4.5 35.5v-21z', { fill: 'none', stroke: '#21D4E8', 'stroke-width': '1.6' }));
    return s;
  };

  function spiral(n) {
    const out = [[0, 0]];
    const dirs = [[1, 0], [1, -1], [0, -1], [-1, 0], [-1, 1], [0, 1]];
    for (let ring = 1; out.length < n; ring++) {
      let q = -ring, r = ring;
      for (let side = 0; side < 6; side++) {
        for (let step = 0; step < ring; step++) {
          if (out.length < n) out.push([q, r]);
          q += dirs[side][0]; r += dirs[side][1];
        }
      }
    }
    return out;
  }

  function mount(root) {
    const items = JSON.parse(root.querySelector('script[type="application/json"]').textContent);
    if (window.HXNew === false) items.forEach((it) => {
      // Después de la fecha de «Nuevo» (js/promo.js) se quita la etiqueta de las fichas
      if (it.k) it.k = it.k.replace(/\s·\s(NUEVO|NEW)$/, '');
      if (it.sk === 'NUEVO' || it.sk === 'NEW') it.sk = 'ISO';
    });
    const dark = root.dataset.theme === 'dark';
    const side = root.dataset.layout === 'side';
    const cell = Number(root.dataset.cell || 130);
    const height = Number(root.dataset.height || 440);
    const gap = cell * 1.04;
    const base = spiral(items.length).map(([q, r]) => ({ x: gap * (q + r / 2), y: gap * 0.866 * r }));
    const real = items.map((it, i) => (it.deco ? -1 : i)).filter((i) => i >= 0);

    root.classList.add('pnl', side ? 'pnl--side' : 'pnl--below', dark ? 'pnl--dark' : 'pnl--light');
    const comb = el('div', 'pnl__comb');
    comb.style.height = height + 'px';
    comb.tabIndex = 0;
    comb.setAttribute('role', 'group');
    comb.setAttribute('aria-roledescription', T.role);
    comb.setAttribute('aria-label', root.dataset.label || 'Panal');

    const cells = items.map((it, i) => {
      const b = el('button', 'pnl__cell');
      b.type = 'button'; b.tabIndex = -1;
      b.style.width = cell + 'px'; b.style.height = Math.round(cell * 1.136) + 'px';
      b.style.marginLeft = -cell / 2 + 'px'; b.style.marginTop = -Math.round(cell * 0.568) + 'px';
      b.setAttribute('aria-label', [it.k, it.t].filter(Boolean).join(' '));
      if (it.deco) b.setAttribute('aria-hidden', 'true');
      const bg = el('span', 'pnl__bg');
      if (!it.deco && !dark) { bg.style.backdropFilter = 'blur(14px)'; bg.style.webkitBackdropFilter = 'blur(14px)'; }
      const ring = svg(cell, cell * 1.136, '0 0 44 50', { class: 'pnl__ring', preserveAspectRatio: 'none' });
      ring.style.width = '100%'; ring.style.height = '100%';
      const rp = path(HEX, { fill: 'none' }); ring.append(rp);
      const inner = el('span', 'pnl__in');
      if (it.ic === 'logo') inner.append(logo(Math.round(cell * 0.42)));
      else {
        const ic = svg(Math.round(cell * 0.22), Math.round(cell * 0.22), '0 0 24 24', { fill: 'none', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' });
        ic.setAttribute('stroke', it.c || (dark ? '#21D4E8' : '#1366B8'));
        ic.append(path(ICONS[it.ic] || ICONS.shield)); inner.append(ic);
      }
      const k = el('span', 'pnl__k', it.sk ?? it.k ?? '');
      k.style.fontSize = Math.max(9, Math.round(cell * 0.07)) + 'px';
      k.style.color = dark ? '#9FE7F1' : '#1366B8';
      const t = el('span', 'pnl__t', it.st || it.t || '');
      t.style.fontSize = Math.max(12, Math.round(cell * 0.105)) + 'px';
      t.style.color = dark ? '#FFFFFF' : '#0A192D';
      inner.append(k, t);
      b.append(bg, ring, inner);
      b.addEventListener('click', () => { if (moved || it.deco) return; goTo(i); });
      comb.append(b);
      return { b, bg, rp, k, t, it };
    });

    // Leyenda
    const cap = el('div', 'pnl__cap');
    cap.setAttribute('aria-live', 'polite');
    const ck = el('span', 'pnl__ck'), ct = el('strong', 'pnl__ct'), cd = el('span', 'pnl__cd'), cb = el('ul', 'pnl__cb');
    const nav = el('div', 'pnl__nav');
    const mkArrow = (label, d) => {
      const a = el('button', 'pnl__arrow'); a.type = 'button'; a.setAttribute('aria-label', label);
      const s = svg(18, 18, '0 0 24 24', { fill: 'none', stroke: 'currentColor', 'stroke-width': '2.2' }); s.append(path(d)); a.append(s);
      return a;
    };
    const prev = mkArrow(T.prev, 'm15 6-6 6 6 6'), next = mkArrow(T.next, 'm9 6 6 6-6 6');
    const pos = el('span', 'pnl__pos');
    const cta = el('a', 'btn2 btn2--sm ' + (dark ? 'btn2--cyan' : 'btn2--primary'));
    nav.append(prev, pos, next, cta);
    const hint = el('span', 'pnl__hint', T.hint);
    cap.append(ck, ct, cd, cb, nav, hint);
    root.append(comb, cap);

    let ox = 0, oy = 0, raf = 0, moved = false, drag = null, last = null, v = { x: 0, y: 0 }, W = comb.clientWidth || 900, H = height, act = -1;

    const nearest = (x, y) => {
      let best = real[0], bd = Infinity;
      real.forEach((i) => { const dx = base[i].x + x, dy = base[i].y + y, d = dx * dx + dy * dy; if (d < bd) { bd = d; best = i; } });
      return best;
    };

    function render() {
      const Rx = Math.max(160, W * 0.5), Ry = Math.max(140, H * 0.5);
      const a = nearest(ox, oy);
      cells.forEach((c, i) => {
        const px = base[i].x + ox, py = base[i].y + oy, e = Math.hypot(px / Rx, py / Ry);
        const f = 1 / (1 + 0.16 * e * e);
        const isAct = i === a;
        const s = Math.max(0.2, Math.min(1, 1 - 0.5 * Math.pow(e, 1.8))) * (isAct ? 1.06 : 1);
        c.b.style.transform = `translate(${Math.round(px * f)}px, ${Math.round(py * f)}px) scale(${s.toFixed(3)})`;
        c.b.style.opacity = s < 0.3 ? 0.55 : 1;
        c.b.style.zIndex = Math.round(s * 100);
        c.b.style.filter = `drop-shadow(0 ${Math.round(18 * s)}px ${Math.round(26 * s)}px rgba(10,25,45,${dark ? 0.45 : (0.14 * s + 0.02).toFixed(3)}))`;
        c.bg.style.background = dark ? (isAct ? 'rgba(33,212,232,.16)' : 'rgba(15,34,56,.92)') : (isAct ? 'rgba(255,255,255,.92)' : (c.it.deco ? 'rgba(255,255,255,.75)' : 'rgba(255,255,255,.66)'));
        c.rp.setAttribute('stroke', isAct ? '#21D4E8' : (dark ? '#2A5480' : 'rgba(255,255,255,.95)'));
        c.rp.setAttribute('stroke-width', isAct ? '1.6' : '0.8');
        c.k.hidden = !(s > 0.7 && !c.it.deco && (c.it.sk ?? c.it.k));
        c.t.hidden = !(s > 0.5 && (c.it.st || c.it.t));
        c.b.setAttribute('aria-current', isAct ? 'true' : 'false');
      });
      if (a !== act) {
        act = a;
        const it = items[a];
        ck.textContent = it.k || ''; ck.hidden = !it.k;
        ct.textContent = it.t || ''; cd.textContent = it.d || '';
        cb.replaceChildren(...(it.b || []).map((x) => el('li', null, x))); cb.hidden = !(it.b && it.b.length);
        cta.hidden = !it.l; cta.textContent = (it.l || '') + ' →'; cta.href = it.href || '#';
        cta.toggleAttribute('data-open-gap', !!it.gap);
        pos.textContent = (real.indexOf(a) + 1) + ' / ' + real.length;
      }
    }

    function goTo(i) {
      const tx = -base[i].x, ty = -base[i].y;
      cancelAnimationFrame(raf);
      if (reduce.matches) { ox = tx; oy = ty; render(); return; }
      const step = () => {
        ox += (tx - ox) * 0.16; oy += (ty - oy) * 0.16;
        if (Math.abs(tx - ox) < 0.5 && Math.abs(ty - oy) < 0.5) { ox = tx; oy = ty; render(); return; }
        render(); raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }
    const stepTo = (d) => { const k = real.indexOf(nearest(ox, oy)); goTo(real[(k + d + real.length) % real.length]); };
    prev.addEventListener('click', () => stepTo(-1));
    next.addEventListener('click', () => stepTo(1));
    comb.addEventListener('keydown', (e) => {
      const map = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
      if (map[e.key]) { e.preventDefault(); stepTo(map[e.key]); }
    });
    cta.addEventListener('click', (e) => {
      if (cta.hasAttribute('data-open-gap') && typeof window.openGapModal === 'function') { e.preventDefault(); window.openGapModal(); }
    });

    comb.addEventListener('pointerdown', (e) => {
      cancelAnimationFrame(raf);
      drag = { x: e.clientX, y: e.clientY, ox, oy }; last = { x: e.clientX, y: e.clientY, t: performance.now() };
      v = { x: 0, y: 0 }; moved = false;
    });
    comb.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!moved && Math.abs(dx) + Math.abs(dy) > 6) {
        moved = true; comb.classList.add('is-drag');
        try { comb.setPointerCapture(e.pointerId); } catch (_) {}
      }
      if (!moved) return;
      const now = performance.now(), dt = Math.max(1, now - last.t);
      v = { x: 0.8 * ((e.clientX - last.x) / dt) + 0.2 * v.x, y: 0.8 * ((e.clientY - last.y) / dt) + 0.2 * v.y };
      last = { x: e.clientX, y: e.clientY, t: now };
      ox = drag.ox + dx; oy = drag.oy + dy; render();
    });
    const end = () => {
      if (!drag) return;
      drag = null; comb.classList.remove('is-drag');
      if (!moved) return;
      const k = reduce.matches ? 0 : 220;
      goTo(nearest(ox + v.x * k, oy + v.y * k));
      setTimeout(() => { moved = false; }, 0);
    };
    comb.addEventListener('pointerup', end);
    comb.addEventListener('pointercancel', end);

    const measure = () => { W = comb.clientWidth || W; H = comb.clientHeight || H; render(); };
    if ('ResizeObserver' in window) new ResizeObserver(measure).observe(comb);
    measure();
  }

  document.querySelectorAll('[data-panal]').forEach(mount);
})();
