/**
 * Global Horizons International School — Reusable UI Components
 * Renders the shared top announcement bar, navigation bar, mobile drawer,
 * global footer, and interactive Campus Tour booking modal across pages.
 */

(function () {
  'use strict';

  function resolvePath(basePath, target) {
    const cleanBase = (basePath || '.').replace(/\/+$/, '');
    return `${cleanBase}/${target.replace(/^\/+/, '')}`;
  }

  function getCrestSVG() {
    return `
      <svg class="brand__crest" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path d="M24 3L41 9.5V22.5C41 33.4 33.6 41.7 24 45C14.4 41.7 7 33.4 7 22.5V9.5L24 3Z"
              fill="#0B1F3A" stroke="#C59B27" stroke-width="2.2"/>
        <circle cx="24" cy="21" r="9.5" stroke="#D9B44A" stroke-width="1.5"/>
        <ellipse cx="24" cy="21" rx="4.6" ry="9.5" stroke="#D9B44A" stroke-width="1.3"/>
        <line x1="14.5" y1="21" x2="33.5" y2="21" stroke="#D9B44A" stroke-width="1.3"/>
        <path d="M16 33.5C19.5 31.5 22.2 31.5 24 33C25.8 31.5 28.5 31.5 32 33.5"
              stroke="#FFFFFF" stroke-width="1.7" stroke-linecap="round"/>
      </svg>
    `;
  }

  function renderHeader(mount) {
    const base = mount.dataset.basePath || '.';
    const active = mount.dataset.active || 'home';
    const link = (p) => resolvePath(base, p);

    mount.innerHTML = `
      <div class="top-bar">
        <div class="container top-bar__inner">
          <p class="top-bar__notice">
            <span class="top-bar__dot" aria-hidden="true"></span>
            <span>Admissions 2026–2027 Now Open for Nursery, Primary &amp; Secondary</span>
            <a href="${link('pages/admissions.html')}">Apply Today</a>
          </p>
          <div class="top-bar__links">
            <a href="${link('index.html#events')}">Academic Calendar</a>
            <a href="${link('pages/admissions.html')}">Tuition &amp; Aid</a>
            <a href="${link('pages/contact.html')}">Contact Office</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="main-navbar">
        <div class="container navbar">
          <a class="brand" href="${link('index.html')}" aria-label="Global Horizons International School Home">
            ${getCrestSVG()}
            <span class="brand__text">
              <span class="brand__name">Global Horizons</span>
              <span class="brand__sub">International School</span>
            </span>
          </a>

          <nav aria-label="Main navigation">
            <ul class="nav-menu">
              <li class="nav-item">
                <a class="nav-link ${active === 'home' ? 'is-active' : ''}" href="${link('index.html')}">Home</a>
              </li>

              <li class="nav-item" data-dropdown>
                <button class="nav-link ${active === 'academics' ? 'is-active' : ''}"
                        type="button"
                        aria-expanded="false"
                        aria-haspopup="true">
                  Academics
                  <svg class="nav-link__chevron" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                    <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
                  </svg>
                </button>
                <div class="nav-dropdown" role="menu">
                  <a class="nav-dropdown__link" href="${link('pages/nursery.html')}" role="menuitem">
                    <span class="nav-dropdown__badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M12 3a4 4 0 0 1 4 4c0 1.8-1.2 3.3-2.8 3.8V14h3.3a3.5 3.5 0 0 1 0 7H7.5a3.5 3.5 0 0 1 0-7h3.3v-3.2A4 4 0 0 1 8 7a4 4 0 0 1 4-4z"/>
                      </svg>
                    </span>
                    <span>
                      <span class="nav-dropdown__title">Nursery School</span>
                      <span class="nav-dropdown__meta">Ages 2–5 • Play-Based &amp; EYFS Montessori</span>
                    </span>
                  </a>
                  <a class="nav-dropdown__link" href="${link('pages/primary.html')}" role="menuitem">
                    <span class="nav-dropdown__badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                      </svg>
                    </span>
                    <span>
                      <span class="nav-dropdown__title">Primary School</span>
                      <span class="nav-dropdown__meta">Ages 5–11 • Inquiry, Literacy &amp; STEM</span>
                    </span>
                  </a>
                  <a class="nav-dropdown__link" href="${link('pages/secondary.html')}" role="menuitem">
                    <span class="nav-dropdown__badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                        <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                      </svg>
                    </span>
                    <span>
                      <span class="nav-dropdown__title">Secondary School</span>
                      <span class="nav-dropdown__meta">Ages 11–18 • IGCSE &amp; IB Diploma Pathway</span>
                    </span>
                  </a>
                  <a class="nav-dropdown__link" href="${link('pages/curriculum.html')}" role="menuitem">
                    <span class="nav-dropdown__badge" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                        <circle cx="12" cy="12" r="9"/>
                        <path d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>
                      </svg>
                    </span>
                    <span>
                      <span class="nav-dropdown__title">Global Curriculum</span>
                      <span class="nav-dropdown__meta">Languages, Arts &amp; University Counseling</span>
                    </span>
                  </a>
                </div>
              </li>

              <li class="nav-item">
                <a class="nav-link ${active === 'admissions' ? 'is-active' : ''}" href="${link('pages/admissions.html')}">Admissions</a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${active === 'campus' ? 'is-active' : ''}" href="${link('pages/campus-life.html')}">Campus Life</a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${active === 'about' ? 'is-active' : ''}" href="${link('pages/about.html')}">About Us</a>
              </li>
              <li class="nav-item">
                <a class="nav-link ${active === 'contact' ? 'is-active' : ''}" href="${link('pages/contact.html')}">Contact</a>
              </li>
            </ul>
          </nav>

          <div class="nav-actions">
            <button type="button" class="btn btn--outline-navy btn--sm" data-open-tour>
              Book a Tour
            </button>
            <a class="btn btn--gold btn--sm" href="${link('pages/admissions.html')}">
              Apply Now
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path fill-rule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clip-rule="evenodd"/>
              </svg>
            </a>
          </div>

          <button class="nav-toggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="mobile-drawer" id="mobile-menu-open">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <line x1="4" y1="6" x2="20" y2="6"/>
              <line x1="4" y1="12" x2="20" y2="12"/>
              <line x1="4" y1="18" x2="20" y2="18"/>
            </svg>
          </button>
        </div>
      </header>

      <div class="mobile-backdrop" id="mobile-backdrop" aria-hidden="true"></div>
      <aside class="mobile-drawer" id="mobile-drawer" aria-label="Mobile navigation" aria-hidden="true">
        <div class="mobile-drawer__head">
          <a class="brand" href="${link('index.html')}">
            ${getCrestSVG()}
            <span class="brand__text">
              <span class="brand__name">Global Horizons</span>
              <span class="brand__sub">International School</span>
            </span>
          </a>
          <button class="mobile-drawer__close" type="button" id="mobile-menu-close" aria-label="Close navigation menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <div class="mobile-drawer__body">
          <ul class="mobile-nav-list">
            <li><a class="mobile-nav-link ${active === 'home' ? 'is-active' : ''}" href="${link('index.html')}">Home</a></li>
            <li>
              <button class="mobile-accordion-btn" type="button" aria-expanded="false" id="mobile-academics-toggle">
                <span>Academics</span>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/>
                </svg>
              </button>
              <div class="mobile-accordion-panel" id="mobile-academics-panel">
                <a href="${link('pages/nursery.html')}">Nursery School (Ages 2–5)</a>
                <a href="${link('pages/primary.html')}">Primary School (Ages 5–11)</a>
                <a href="${link('pages/secondary.html')}">Secondary School (Ages 11–18)</a>
                <a href="${link('pages/curriculum.html')}">Global Curriculum</a>
              </div>
            </li>
            <li><a class="mobile-nav-link" href="${link('pages/admissions.html')}">Admissions</a></li>
            <li><a class="mobile-nav-link" href="${link('pages/campus-life.html')}">Campus Life</a></li>
            <li><a class="mobile-nav-link" href="${link('pages/about.html')}">About Us</a></li>
            <li><a class="mobile-nav-link" href="${link('pages/contact.html')}">Contact</a></li>
          </ul>
        </div>

        <div class="mobile-drawer__footer">
          <button type="button" class="btn btn--outline-navy" data-open-tour>Book a Campus Tour</button>
          <a class="btn btn--gold" href="${link('pages/admissions.html')}">Apply for 2026–2027</a>
        </div>
      </aside>
    `;
  }

  function renderFooter(mount) {
    const base = mount.dataset.basePath || '.';
    const link = (p) => resolvePath(base, p);

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-main">
            <div class="footer-brand">
              <a class="brand" href="${link('index.html')}">
                ${getCrestSVG()}
                <span class="brand__text">
                  <span class="brand__name">Global Horizons</span>
                  <span class="brand__sub">International School</span>
                </span>
              </a>
              <p class="footer-motto">
                Rooted in academic excellence and guided by global citizenship, nurturing curious learners from Nursery through Secondary graduation.
              </p>
              <div class="footer-badges" aria-label="Curriculum pathways">
                <span class="footer-badge">EYFS Montessori</span>
                <span class="footer-badge">Cambridge Primary</span>
                <span class="footer-badge">IGCSE &amp; IB Pathway</span>
              </div>
            </div>

            <div>
              <h3 class="footer-col__title">School Divisions</h3>
              <ul class="footer-links">
                <li><a href="${link('pages/nursery.html')}">Nursery School (Ages 2–5)</a></li>
                <li><a href="${link('pages/primary.html')}">Primary School (Ages 5–11)</a></li>
                <li><a href="${link('pages/secondary.html')}">Secondary School (Ages 11–18)</a></li>
                <li><a href="${link('pages/curriculum.html')}">Curriculum &amp; Languages</a></li>
                <li><a href="${link('pages/campus-life.html')}">Arts, Sports &amp; Robotics</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-col__title">Admissions &amp; School</h3>
              <ul class="footer-links">
                <li><a href="${link('pages/admissions.html')}">Admissions Process</a></li>
                <li><a href="${link('pages/admissions.html')}">Tuition &amp; Scholarships</a></li>
                <li><a href="${link('pages/about.html')}">Leadership &amp; Faculty</a></li>
                <li><a href="${link('index.html#events')}">News &amp; Events</a></li>
                <li><a href="${link('pages/contact.html')}">Careers at GHIS</a></li>
              </ul>
            </div>

            <div>
              <h3 class="footer-col__title">Visit &amp; Stay Informed</h3>
              <div class="footer-contact-list">
                <div class="footer-contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>140 Horizon Boulevard, Diplomatic Quarter</span>
                </div>
                <div class="footer-contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                  <span>+1 (555) 284-9100</span>
                </div>
                <div class="footer-contact-item">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <rect x="2" y="4" width="20" height="16" rx="2"/>
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                  </svg>
                  <span>admissions@globalhorizons.edu</span>
                </div>
              </div>

              <form class="footer-newsletter" id="footer-newsletter-form" novalidate>
                <label class="footer-newsletter__label" for="newsletter-email">School Prospectus &amp; Updates</label>
                <div class="footer-newsletter__form">
                  <input class="footer-newsletter__input" id="newsletter-email" type="email" placeholder="Parent email address" required>
                  <button class="btn btn--gold btn--sm" type="submit">Join</button>
                </div>
                <p class="footer-newsletter__msg" id="newsletter-feedback" role="status" aria-live="polite"></p>
              </form>
            </div>
          </div>

          <div class="footer-bottom">
            <p>&copy; <span id="footer-year"></span> Global Horizons International School. All rights reserved.</p>
            <div class="footer-bottom__legal">
              <a href="${link('pages/about.html')}">Safeguarding Policy</a>
              <a href="${link('pages/contact.html')}">Privacy Notice</a>
              <a href="${link('pages/admissions.html')}">Admissions Charter</a>
            </div>
          </div>
        </div>
      </footer>

      <button class="back-to-top" id="back-to-top" type="button" aria-label="Back to top">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 15l-6-6-6 6"/>
        </svg>
      </button>
    `;
  }

  function renderTourModal(mount) {
    mount.innerHTML = `
      <div class="modal-overlay" id="tour-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="tour-modal-title">
        <div class="modal-dialog">
          <button class="modal-close" type="button" id="tour-modal-close" aria-label="Close modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          </button>

          <div id="tour-form-container">
            <span class="eyebrow">Private Campus Visit</span>
            <h2 class="modal-title" id="tour-modal-title">Schedule a Campus Tour</h2>
            <p class="modal-desc">
              Meet our division heads, explore our Nursery, Primary, or Secondary classrooms, and experience campus life firsthand.
            </p>

            <form id="tour-booking-form">
              <div class="form-grid">
                <div class="form-group">
                  <label class="form-label" for="tour-parent-name">Parent / Guardian Name</label>
                  <input class="form-control" id="tour-parent-name" type="text" placeholder="e.g. Dr. Elena Vance" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="tour-email">Email Address</label>
                  <input class="form-control" id="tour-email" type="email" placeholder="parent@example.com" required>
                </div>
                <div class="form-group">
                  <label class="form-label" for="tour-division">Division of Interest</label>
                  <select class="form-control" id="tour-division" required>
                    <option value="">Select division</option>
                    <option value="Nursery (Ages 2–5)">Nursery (Ages 2–5)</option>
                    <option value="Primary (Ages 5–11)">Primary (Ages 5–11)</option>
                    <option value="Secondary (Ages 11–18)">Secondary (Ages 11–18)</option>
                    <option value="Multiple Divisions">Multiple Divisions</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label" for="tour-date">Preferred Visit Date</label>
                  <input class="form-control" id="tour-date" type="date" required>
                </div>
                <div class="form-group form-group--full">
                  <label class="form-label" for="tour-notes">Student Interests or Questions (Optional)</label>
                  <textarea class="form-control" id="tour-notes" rows="2" placeholder="Tell us about your child's current grade or specific interests..."></textarea>
                </div>
              </div>
              <div style="margin-top: 1.25rem; display: flex; justify-content: flex-end; gap: 0.75rem;">
                <button type="button" class="btn btn--outline-navy btn--sm" id="tour-cancel-btn">Cancel</button>
                <button type="submit" class="btn btn--gold">Request Private Tour</button>
              </div>
            </form>
          </div>

          <div class="modal-success" id="tour-success-state" hidden>
            <div class="modal-success__icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                <path d="M20 6L9 17l-5-5"/>
              </svg>
            </div>
            <h3 class="modal-title" style="margin-top: 0;">Tour Request Received</h3>
            <p class="modal-desc" id="tour-success-summary" style="margin-bottom: 1.5rem;"></p>
            <button type="button" class="btn btn--navy" id="tour-done-btn">Return to Homepage</button>
          </div>
        </div>
      </div>
    `;
  }

  function initHeaderInteractions() {
    const header = document.getElementById('main-navbar');
    const menuOpenBtn = document.getElementById('mobile-menu-open');
    const menuCloseBtn = document.getElementById('mobile-menu-close');
    const drawer = document.getElementById('mobile-drawer');
    const backdrop = document.getElementById('mobile-backdrop');
    const academicsToggle = document.getElementById('mobile-academics-toggle');
    const academicsPanel = document.getElementById('mobile-academics-panel');
    const dropdownItems = document.querySelectorAll('[data-dropdown]');

    function handleScroll() {
      if (!header) return;
      header.classList.toggle('is-scrolled', window.scrollY > 24);
      const topBtn = document.getElementById('back-to-top');
      if (topBtn) {
        topBtn.classList.toggle('is-visible', window.scrollY > 480);
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    function setDrawerOpen(open) {
      if (!drawer || !backdrop || !menuOpenBtn) return;
      drawer.classList.toggle('is-open', open);
      backdrop.classList.toggle('is-open', open);
      drawer.setAttribute('aria-hidden', String(!open));
      backdrop.setAttribute('aria-hidden', String(!open));
      menuOpenBtn.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    }

    menuOpenBtn?.addEventListener('click', () => setDrawerOpen(true));
    menuCloseBtn?.addEventListener('click', () => setDrawerOpen(false));
    backdrop?.addEventListener('click', () => setDrawerOpen(false));

    academicsToggle?.addEventListener('click', () => {
      const expanded = academicsToggle.getAttribute('aria-expanded') === 'true';
      academicsToggle.setAttribute('aria-expanded', String(!expanded));
      academicsPanel?.classList.toggle('is-open', !expanded);
    });

    // Desktop dropdown toggle for click & keyboard accessibility
    dropdownItems.forEach((item) => {
      const trigger = item.querySelector('button');
      trigger?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = item.getAttribute('data-open') === 'true';
        dropdownItems.forEach((el) => {
          el.setAttribute('data-open', 'false');
          el.querySelector('button')?.setAttribute('aria-expanded', 'false');
        });
        item.setAttribute('data-open', String(!isOpen));
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    document.addEventListener('click', () => {
      dropdownItems.forEach((el) => {
        el.setAttribute('data-open', 'false');
        el.querySelector('button')?.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        setDrawerOpen(false);
        dropdownItems.forEach((el) => {
          el.setAttribute('data-open', 'false');
          el.querySelector('button')?.setAttribute('aria-expanded', 'false');
        });
      }
    });
  }

  function initFooterInteractions() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const topBtn = document.getElementById('back-to-top');
    topBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    const newsletterForm = document.getElementById('footer-newsletter-form');
    const emailInput = document.getElementById('newsletter-email');
    const feedback = document.getElementById('newsletter-feedback');

    newsletterForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!emailInput || !feedback) return;
      const value = emailInput.value.trim();
      if (!value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        feedback.textContent = 'Please enter a valid email address.';
        emailInput.focus();
        return;
      }
      feedback.textContent = 'Thank you! Our digital school prospectus is on its way.';
      emailInput.value = '';
    });
  }

  function initTourModal() {
    const modal = document.getElementById('tour-modal');
    if (!modal) return;

    const closeBtn = document.getElementById('tour-modal-close');
    const cancelBtn = document.getElementById('tour-cancel-btn');
    const doneBtn = document.getElementById('tour-done-btn');
    const form = document.getElementById('tour-booking-form');
    const formBox = document.getElementById('tour-form-container');
    const successBox = document.getElementById('tour-success-state');
    const successSummary = document.getElementById('tour-success-summary');
    const dateInput = document.getElementById('tour-date');

    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
    }

    function openModal(preselectedDivision) {
      if (preselectedDivision) {
        const select = document.getElementById('tour-division');
        if (select) select.value = preselectedDivision;
      }
      if (formBox && successBox) {
        formBox.hidden = false;
        successBox.hidden = true;
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      document.getElementById('tour-parent-name')?.focus();
    }

    function closeModal() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-tour]');
      if (trigger) {
        e.preventDefault();
        // Close mobile drawer if open
        const drawer = document.getElementById('mobile-drawer');
        const backdrop = document.getElementById('mobile-backdrop');
        drawer?.classList.remove('is-open');
        backdrop?.classList.remove('is-open');
        openModal(trigger.getAttribute('data-division') || '');
      }
    });

    closeBtn?.addEventListener('click', closeModal);
    cancelBtn?.addEventListener('click', closeModal);
    doneBtn?.addEventListener('click', closeModal);

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const parentName = document.getElementById('tour-parent-name')?.value.trim();
      const division = document.getElementById('tour-division')?.value;
      const date = document.getElementById('tour-date')?.value;

      if (formBox && successBox && successSummary) {
        successSummary.textContent =
          `Thank you, ${parentName}. Our Admissions Office has reserved your inquiry for ${division} on ${date} and will confirm your itinerary by email shortly.`;
        formBox.hidden = true;
        successBox.hidden = false;
        form.reset();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const headerMount = document.getElementById('site-header');
    const footerMount = document.getElementById('site-footer');
    const modalMount = document.getElementById('tour-modal-root');

    if (headerMount) {
      renderHeader(headerMount);
      initHeaderInteractions();
    }
    if (footerMount) {
      renderFooter(footerMount);
      initFooterInteractions();
    }
    if (modalMount) {
      renderTourModal(modalMount);
      initTourModal();
    }
  });
})();
