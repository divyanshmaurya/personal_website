/* ============================================================
   Divyansh Maurya — Personal Website
   Minimal interactions
   ============================================================ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Nav background on scroll ---------- */
  const nav = document.getElementById('nav');
  if (nav) {
    const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- Mobile menu ---------- */
  const burger = document.getElementById('burger');
  const menu = document.getElementById('mobileMenu');
  if (burger && menu) {
    const closeMenu = () => {
      burger.classList.remove('open');
      menu.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
    };
    burger.addEventListener('click', () => {
      const open = burger.classList.toggle('open');
      menu.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
    });
    menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  }

  /* ---------- Reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if (prefersReduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  /* ---------- Active nav link ---------- */
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');
  if ('IntersectionObserver' in window && navLinks.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((l) =>
              l.classList.toggle('active', l.getAttribute('href') === '#' + id)
            );
          }
        });
      },
      { threshold: 0.3, rootMargin: '-25% 0px -45% 0px' }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------- Hero "currently" typewriter ---------- */
  const rot = document.getElementById('rotator');
  if (rot) {
    const phrases = [
      'building agentic AI at MSITEK',
      'shipping SMart Retail AI to the SAP Store',
      'decoding EEG for a brain-controlled wheelchair',
      'open to AI / ML & software engineering roles',
    ];
    if (prefersReduced) {
      rot.textContent = phrases[0];
    } else {
      let pi = 0, ci = 0, deleting = false;
      const tick = () => {
        const full = phrases[pi];
        rot.textContent = full.slice(0, ci);
        if (!deleting) {
          if (ci < full.length) { ci++; setTimeout(tick, 42); }
          else { deleting = true; setTimeout(tick, 1900); }
        } else {
          if (ci > 0) { ci--; setTimeout(tick, 22); }
          else { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 360); }
        }
      };
      setTimeout(tick, 900);
    }
  }
})();
