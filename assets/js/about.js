/**
 * Global Horizons International School — About Page Interactions
 * Handles scroll reveal animations, section jump-nav highlight,
 * and interactive facility category filtering.
 */

(function () {
  'use strict';

  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  function initFacilityFilters() {
    const filterBar = document.getElementById('facility-filters');
    const cards = document.querySelectorAll('[data-facility-card]');
    if (!filterBar || !cards.length) return;

    const buttons = filterBar.querySelectorAll('[data-filter]');

    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const category = btn.dataset.filter || 'all';

        buttons.forEach((b) => {
          const isActive = b === btn;
          b.classList.toggle('is-active', isActive);
          b.setAttribute('aria-pressed', String(isActive));
        });

        cards.forEach((card) => {
          const categories = (card.dataset.category || '').split(' ');
          const match = category === 'all' || categories.includes(category);
          card.hidden = !match;
        });
      });
    });
  }

  function initSubnavHighlight() {
    const links = document.querySelectorAll('.subnav-link');
    if (!links.length || !('IntersectionObserver' in window)) return;

    const sections = Array.from(links)
      .map((link) => document.querySelector(link.getAttribute('href')))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            links.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveals();
    initFacilityFilters();
    initSubnavHighlight();
  });
})();
