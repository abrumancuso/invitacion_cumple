/* =========================================================
   ABRU'S 23 — interacciones vanilla
   ========================================================= */

(() => {
  'use strict';

  /* ⬇️ REEMPLAZÁ ESTE VALOR por tu número con código 549 (sin + ni espacios).
     Ejemplo: '5491122334455'                                            */
  const WHATSAPP_NUMBER = '549XXXXXXXXXX';

  const EVENT_ISO = '2026-12-19T12:00:00-03:00';
  const RSVP_TEXT = 'Hola Abru! Confirmo que voy a tus 23 a las 12hs a aprovechar el índice UV';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  /* Entrada tipo scrapbook --------------------------------------- */
  const startEntrance = () => {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      document.body.classList.add('is-loaded');
    }));
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startEntrance, { once: true });
  } else {
    startEntrance();
  }

  /* Placeholders de fotos ---------------------------------------- */
  const applyFallback = (img) => {
    if (img.dataset.fallbackDone || !img.dataset.fallback) return;
    img.dataset.fallbackDone = 'true';
    img.src = img.dataset.fallback;
  };

  $$('img[data-fallback]').forEach((img) => {
    // El error puede dispararse antes de que este script (defer) corra.
    if (img.complete && img.naturalWidth === 0) applyFallback(img);
    img.addEventListener('error', () => applyFallback(img));
  });

  /* Cuenta regresiva --------------------------------------------- */
  const target = new Date(EVENT_ISO).getTime();
  const cells = {
    days: $('#cdDays'),
    hours: $('#cdHours'),
    mins: $('#cdMins'),
    secs: $('#cdSecs')
  };
  const status = $('#ticketStatus');
  const pad = (n) => String(n).padStart(2, '0');

  const tick = () => {
    const remaining = Math.max(0, target - Date.now());

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor((remaining % 86400000) / 3600000);
    const mins = Math.floor((remaining % 3600000) / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);

    cells.days.textContent = pad(days);
    cells.hours.textContent = pad(hours);
    cells.mins.textContent = pad(mins);
    cells.secs.textContent = pad(secs);

    if (remaining === 0) {
      status.textContent = '¡ES HORA!';
      clearInterval(interval);
    }
  };

  const interval = setInterval(tick, 1000);
  tick();

  /* Confeti ------------------------------------------------------ */
  const confettiLayer = $('#confettiLayer');
  const colors = ['#D91E36', '#F279A6', '#C6D3DB', '#A9D8E8', '#FFFDF8', '#181818'];

  const burst = (origin, amount = 18) => {
    if (REDUCED_MOTION || !origin || !confettiLayer) return;

    const rect = origin.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    for (let i = 0; i < amount; i += 1) {
      const piece = document.createElement('i');
      const angle = (Math.PI * 2 * i) / amount + Math.random() * 0.5;
      const distance = 55 + Math.random() * 95;

      piece.className = 'confetti';
      piece.style.setProperty('--x', `${centerX}px`);
      piece.style.setProperty('--y', `${centerY}px`);
      piece.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      piece.style.setProperty('--dy', `${Math.sin(angle) * distance - 25}px`);
      piece.style.setProperty('--rot', `${Math.round(Math.random() * 720 - 360)}deg`);
      piece.style.setProperty('--delay', `${(Math.random() * 0.08).toFixed(2)}s`);
      piece.style.setProperty('--c', colors[i % colors.length]);

      piece.addEventListener('animationend', () => piece.remove(), { once: true });
      confettiLayer.appendChild(piece);
    }
  };

  $('#num23')?.addEventListener('click', (event) => burst(event.currentTarget, 22));
  $('#bowling')?.addEventListener('click', (event) => burst(event.currentTarget, 16));

  /* Notas escondidas detrás de las fotos ------------------------- */
  $$('.photo').forEach((photo) => {
    photo.addEventListener('click', () => {
      const revealed = photo.classList.toggle('is-revealed');
      photo.setAttribute('aria-pressed', String(revealed));
    });
  });

  /* Checklist ---------------------------------------------------- */
  const checkItems = $$('.check-item');
  const pase = $('#pase');

  const syncChecklist = () => {
    const complete = checkItems.every((item) => item.classList.contains('is-checked'));
    pase?.classList.toggle('is-visible', complete);
    if (complete) burst(pase, 12);
  };

  checkItems.forEach((item) => {
    item.addEventListener('click', () => {
      const checked = item.classList.toggle('is-checked');
      item.setAttribute('aria-pressed', String(checked));
      syncChecklist();
    });
  });

  /* RSVP por WhatsApp ------------------------------------------- */
  const rsvp = $('#rsvp');
  const isValidNumber = /^549\d{10}$/.test(WHATSAPP_NUMBER);
  const encodedText = encodeURIComponent(RSVP_TEXT);

  if (isValidNumber) {
    rsvp.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedText}`;
  } else {
    // Sin número cargado: igual abre WhatsApp con el texto listo para compartir.
    rsvp.href = `https://wa.me/?text=${encodedText}`;
    console.warn('RSVP: cargá tu número en WHATSAPP_NUMBER en script.js (formato 549...).');
  }

  rsvp?.addEventListener('click', () => burst(rsvp, 8));
})();
