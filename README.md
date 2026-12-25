# Vignesh S — Personal Portfolio

A responsive, single-page static portfolio website for the **SaiKet Systems Full Stack Development Internship — Task 1**, redesigned with **spatial glassmorphism**, subtle **3D pointer interactions**, and strict colour discipline using semantic HTML5, CSS3, vanilla JavaScript, and Bootstrap 5.3 via CDN.

## Features

- **Frosted Sticky Navbar** with scrolled elevation state, animated active link underline, and auto-closing mobile menu.
- **Hero Section** on a clean burnished marigold canvas with staggered entrance animations, role typing effect, role badges, a 3D spatial identity glass card (`VS`, 1 Year Experience, Web Development & UI/UX), tactile call-to-action buttons, and social pill links.
- **About Section** featuring a layered spatial layout: first-person bio glass card, experience/focus snapshot card, and 3 interactive interest cards (movies, anime, drawing) with original inline SVG icons.
- **Skills Section** with 4 spatial glass cards grouped into **Programming** (Python, Java, C), **Web Development** (HTML, CSS), **Database** (MySQL), and **AI & Automation** (AI Tools Orchestration, Agentic Orchestration) — no percentage bars.
- **Projects 3D Glassmorphism Carousel** using Bootstrap 5 on a marigold background with static soft chalk grey and white glow shapes, frosted 3D glass cards (`backdrop-filter` + `-webkit-backdrop-filter`), image hover parallax, 3 demo placeholder slides, uniform `16:10` SVG placeholder images, swipe support, hover pause, indicators, arrow controls, and a Pause/Play autoplay toggle.
- **Contact Section** with spatial glass cards for direct links (email, GitHub, LinkedIn) and a vanilla JS validated demo form (trimmed inputs, live character count, inline error states, focus on first invalid field, and honest no-backend confirmation message with `mailto:` link).
- **Footer Strip** in deep petrol with chalk grey text, interactive social icons, and dynamic copyright year.
- **3D Micro-Interactions & Accessibility**
  - Restrained `requestAnimationFrame`-throttled pointer-based 3D card tilt and light-following glare (`[data-tilt]`), automatically disabled on touch devices and when `prefers-reduced-motion: reduce`.
  - Strict colour palette defined as CSS variables: Chalk grey (`#eceeef`), Burnished marigold (`#f2a900`), Deep petrol (`#1b3b48`), and Black (`#111111`).
  - Bootstrap default overrides (zero blue links, buttons, or focus rings).
  - Skip link, visible keyboard focus outlines, semantic landmarks, labels, and alt text.
  - Scroll progress bar, back-to-top button, and staggered `IntersectionObserver` reveal animations gated behind `html.js-enabled` so content stays visible if JavaScript fails to load.

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Spatial Glassmorphism, `backdrop-filter`, 3D Transforms)
- Vanilla JavaScript (ES6+, `IntersectionObserver`, `requestAnimationFrame`, Form Validation)
- [Bootstrap 5.3](https://getbootstrap.com/) via CDN
- Google Fonts: **Space Grotesk** and **Inter**

## Project Structure

```text
.
├── index.html
├── style.css
├── script.js
├── README.md
└── images/
    ├── project-1.svg
    ├── project-2.svg
    └── project-3.svg
```

## How to Run Locally

1. **Direct open:** Double-click `index.html` to open it in any modern browser.
2. **Local server (recommended):**
   - **VS Code:** Open the folder and click **Go Live** using the Live Server extension.
   - **Python:** Run in the project folder:
     ```bash
     python -m http.server 5500
     ```
     Then open `http://localhost:5500` in your browser.
