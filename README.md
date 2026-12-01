# Flowbit — SaaS Landing Page (HTML / CSS / JavaScript)

A fully responsive landing page for a fictional project-management SaaS, built with **semantic HTML5, modern CSS and vanilla JavaScript** — no frameworks, no build step.

🔗 **Live demo:** https://IvanRak9.github.io/saas-landing-html/

![Desktop screenshot](screenshots/desktop.png)

<img src="screenshots/mobile.png" alt="Mobile screenshot" width="260" />

## Features

- 📱 **Mobile-first responsive layout** (CSS Grid + Flexbox, fluid typography with `clamp()`)
- 🍔 **Burger menu** with animated icon, Escape-to-close and body scroll lock
- 🧭 **Sticky header** + active nav link highlighting (IntersectionObserver)
- ✨ **Scroll reveal animations** with staggered delays
- 🔢 **Animated number counters**
- 💳 **Monthly / yearly pricing toggle** (accessible `role="switch"`)
- 🎠 **Testimonials slider** — arrows, dots, touch swipe, autoplay, pause on hover
- ❓ **FAQ accordion** using native `<details>` / `<summary>`
- ✅ **Form validation** — on blur and on submit, inline error messages, `aria-invalid`
- ⬆️ Scroll-to-top button
- ♿ Accessibility: skip link, focus styles, ARIA attributes, `prefers-reduced-motion` support

## Tech stack

| | |
|---|---|
| Markup | HTML5 (semantic tags) |
| Styles | CSS3, custom properties, BEM naming |
| Scripts | Vanilla JavaScript (ES6+) |
| Font | Inter (Google Fonts) |

## Project structure

```
saas-landing-html/
├── index.html
├── css/style.css
├── js/main.js
├── img/favicon.svg
└── screenshots/
```

## Run locally

No installation needed — just open `index.html` in a browser, or use the **Live Server** extension in VS Code.

## Deploy to GitHub Pages

Repository → **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `root` → Save.

---

*Flowbit is a fictional brand created for this portfolio project; company names and testimonials are sample content.*
