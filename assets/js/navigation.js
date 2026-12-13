/* Responsive navigation: toggle state, keyboard dismissal and desktop reset. */
(() => {
  'use strict';

  const toggle = document.getElementById('nav-hamburger');
  const menu = document.getElementById('mobile-menu');

  function closeMenu() {
    toggle.setAttribute('aria-expanded', 'false');
    menu.classList.remove('open');
  }

  toggle.addEventListener('click', () => {
    if (toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
    } else {
      toggle.setAttribute('aria-expanded', 'true');
      menu.classList.add('open');
    }
  });

  menu.addEventListener('click', event => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      toggle.focus();
    }
  });

  // Reset mobile state when returning to the desktop layout.
  matchMedia('(min-width:1101px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });

  // The booking dialog also closes navigation when opened from a mobile CTA.
  window.SMNavigation = Object.freeze({ closeMenu });
})();
