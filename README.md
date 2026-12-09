# Global Horizons International School — Website

A clean, modern, responsive website for **Global Horizons International School** (Nursery, Primary, and Secondary), built with semantic HTML, modular CSS, and vanilla JavaScript.

## Project Structure

```text
global-horizons-school/
├── index.html                  # Flagship homepage
├── README.md                   # Architecture & component guide
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Navy, white/ivory, and gold design tokens
│   │   ├── base.css            # Reset, typography, buttons, reveal utilities
│   │   ├── components.css      # Reusable navbar, drawer, footer, and modal
│   │   └── home.css            # Homepage-specific layout and sections
│   ├── js/
│   │   ├── components.js       # Shared UI component renderer & interactions
│   │   └── home.js             # Counters, division explorer tabs, carousel
│   └── images/
│       ├── hero-campus.jpg
│       ├── nursery-learning.jpg
│       ├── primary-discovery.jpg
│       └── secondary-scholars.jpg
└── pages/                      # Reserved for future division & service pages
    └── (nursery.html, primary.html, secondary.html, curriculum.html,
         admissions.html, campus-life.html, about.html, contact.html)
```

## Reusable Components

Future pages inside `pages/` can reuse the full navigation bar, mobile drawer, footer, and Campus Tour modal by including:

```html
<div id="site-header" data-base-path=".." data-active="academics"></div>
<!-- Page content -->
<div id="site-footer" data-base-path=".."></div>
<div id="tour-modal-root"></div>
<script src="../assets/js/components.js"></script>
```
