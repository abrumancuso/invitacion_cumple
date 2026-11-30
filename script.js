/* =========================================================
   ABRU'S 23 — POOL PARTY
   Interacciones vanilla. Sin backend, sin número hardcodeado.
   ========================================================= */

(() => {
  'use strict';

  const EVENT_ISO = '2026-12-19T12:00:00-03:00';
  const RSVP_TEXT = 'Hola Abru! Confirmo que voy a tus 23 a las 12hs a aprovechar el índice UV';

  // ⬇️ ACÁ VA TU NÚMERO: código país + código de área + número, sin + ni espacios.
  // Ejemplo: '5491122334455'. Si lo dejás vacío, el botón abre el compartir
  // de WhatsApp para que el invitado elija tu contacto.
  const WHATSAPP_NUMBER = '5491127051150';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));

  /* Entrada tipo collage --------------------------------------- */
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

  /* Placeholders de fotos -------------------------------------- */
  const applyFallback = (img) => {
    if (img.dataset.fallbackDone || !img.dataset.fallback) return;
    img.dataset.fallbackDone = 'true';
    img.src = img.dataset.fallback;
  };

  $$('img[data-fallback]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) applyFallback(img);
    img.addEventListener('error', () => applyFallback(img));
  });

  /* Cuenta regresiva ------------------------------------------- */
  const target = new Date(EVENT_ISO).getTime();
  const cells = {
    days: $('#cdDays'),
    hours: $('#cdHours'),
    mins: $('#cdMins'),
    secs: $('#cdSecs')
  };
  const ticketSub = $('.ticket__sub');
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
      if (ticketSub) ticketSub.textContent = '¡ES HORA!';
      clearInterval(interval);
    }
  };

  const interval = setInterval(tick, 1000);
  tick();

  /* Confeti ---------------------------------------------------- */
  const confettiLayer = $('#confettiLayer');
  const colors = ['#D10056', '#B2054C', '#007DCC', '#FFB900', '#F7F3EC', '#18131A'];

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

  /* 23: si el usuario agrega assets/globos-23.png, se usa solo. */
  const num23 = $('#num23');
  const num23Png = $('#num23Png');
  if (num23 && num23Png?.dataset.src) {
    const probe = new Image();
    probe.addEventListener('load', () => {
      num23Png.src = num23Png.dataset.src;
      num23.classList.add('has-png');
    }, { once: true });
    probe.src = num23Png.dataset.src;
  }

  num23?.addEventListener('click', (event) => burst(event.currentTarget, 22));
  $('#bowling')?.addEventListener('click', (event) => burst(event.currentTarget, 16));

  /* Notas detrás de las fotos ---------------------------------- */
  $$('.photo').forEach((photo) => {
    photo.addEventListener('click', () => {
      const revealed = photo.classList.toggle('is-revealed');
      photo.setAttribute('aria-pressed', String(revealed));
    });
  });

  /* Checklist (3 opciones) ------------------------------------- */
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

  /* RSVP: WhatsApp con texto precargado ------------------------ */
  const rsvp = $('#rsvp');
  if (rsvp) {
    const waBase = WHATSAPP_NUMBER ? `https://wa.me/${WHATSAPP_NUMBER}` : 'https://wa.me';
    rsvp.href = `${waBase}?text=${encodeURIComponent(RSVP_TEXT)}`;
    rsvp.addEventListener('click', () => burst(rsvp, 8));
  }
})();
