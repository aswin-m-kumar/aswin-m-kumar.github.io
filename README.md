<div align="center">
  <h1>Aswin M. Kumar - Personal Portfolio</h1>
  <p>
    A single-page Liquid Glass portfolio for an AI/AIoT, full-stack, Flutter, and power-systems engineer.
  </p>
  <p>
    <a href="https://aswin-m-kumar.github.io"><b>Live Preview</b></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
    <img src="https://img.shields.io/badge/Liquid-Glass-38BDF8?style=for-the-badge" alt="Liquid Glass UI" />
  </p>
</div>

<hr />

## Architecture

Built with pure HTML5, CSS3, and Vanilla JS. There are no build tools, package managers, frameworks, or additional hosting platforms.

- **Design System**: Liquid Glass surfaces with specular top highlights, translucent elevated fills, ambient radial orbs, and restrained blur.
- **Single-Page Flow**: Smooth-scrolling sections with a sticky floating navbar, scroll-spy navigation, and a mobile glass drawer.
- **Theme System**: A compact sun/moon pill switch toggles the complete color system on `data-theme`.
- **Performance**: Blur is limited to primary cards, the navbar, buttons, floating metric badges, and drawer surfaces. Small tags and status pills intentionally remain flat. Mobile breakpoints reduce blur, and ambient motion respects `prefers-reduced-motion`.
- **No Typewriter Effects**: The hero `<h1>` is present in the initial HTML and renders immediately.

## Liquid Glass Visual System

The design system is defined with semantic custom properties in `styles.css`:

- **Light theme**: base `#F4F6FB`, primary text `#0F172A`, secondary text `#475569`, glass fills at `rgba(255, 255, 255, 0.62)` and `rgba(255, 255, 255, 0.78)`, accent `#2563EB` / `#0284C7`.
- **Dark theme**: base `#070B14`, primary text `#F8FAFC`, secondary text `#94A3B8`, glass fills at `rgba(15, 23, 42, 0.56)` and `rgba(15, 23, 42, 0.74)`, accent `#38BDF8` / `#818CF8`.
- **Optics**: primary glass surfaces use `backdrop-filter: blur(18px) saturate(145%)`, reduced to `12px` on screens at or below 768px. Small tags and pills intentionally remain flat for speed.
- **Statuses**: projects use semantic pills for live, completed, in-progress, and award states, with independent light/dark color tokens.
- **Ambient layer**: three non-interactive radial orbs drift behind the page with GPU-friendly `translate3d()` animation. Motion is disabled when the user prefers reduced motion.

## Light / Dark Mode

- Light mode is the default.
- The navbar toggle uses `role="switch"` with sun and moon icons and updates `aria-checked`.
- The selected theme is stored in `localStorage` under the key `theme`.
- `index.html`, `game.html`, and `orbital-dodge.html` read the same key so the selected state stays consistent across the site. The games keep their native dark arcade visuals.
- To reset the preference, clear the `theme` key in browser storage and reload.
- The theme is applied before the stylesheet loads to prevent a flash of the wrong theme.

## Single-Page Sections

- **Hero**: Name, AI/AIoT and power-systems role, final-year CET bio, primary actions, portrait, and four glass metric chips (CGPA, CGPU leadership, ICC registrations, Satwa Hackathon).
- **Two Engineering Tracks**: A two-column glass strip for AI/AIoT product engineering and core electrical/embedded systems.
- **Featured Projects**: Six Liquid Glass project cards with status pills: InternBuddy CET, Pocket Lens, InternAgent, Nucleus, the in-progress Hydrogen Fuel-Cell Marine Propulsion model, and Trash Nada. A secondary strip covers the in-progress PMSM FOC simulation, the completed off-grid solar design mini project, the in-progress Placement Tracker, and Not_KTU_Results.
- **Experience**: Qurocare, PgBee, Keltron Advanced Studies, and Delta Automations.
- **Skills & Coursework**: Languages, App & Web, Data & AI, Embedded, Power Electronics, Security & Tools, plus a wide Core Coursework & Credentials card covering control systems, renewable energy, VLSI exploration, and Anthropic/Google certifications.
- **Leadership**: CGPU Student Wing, Internship Cell CET, EEE Department CET, SAE INDIA CET, and technical society teams at ASME CET and EVolve Racing CET.
- **Interactive Playground**: Links to the two standalone browser games.
- **Contact**: One-click email copy with toast feedback, GitHub and LinkedIn links, and a Formspree-backed contact form.

## Preserved Interactive Routes

The single-page portfolio links to both standalone games, which remain intact for GitHub Pages:

- [**Orbital Dodge**](orbital-dodge.html): A fast-paced canvas endurance game.
- [**Circuit Master**](game.html): A five-level grid-based circuit puzzle with battery and bulb tiles using clean `🔋` and `💡` glyphs.

## Local Preview

1. Clone the repository:
   ```bash
   git clone https://github.com/aswin-m-kumar/aswin-m-kumar.github.io.git
   ```
2. Open `index.html` directly in a modern browser, or serve the repository locally:
   ```bash
   cd aswin-m-kumar.github.io
   python3 -m http.server 8000
   ```
3. Visit `http://localhost:8000/`. Use `http://localhost:8000/game.html` and `http://localhost:8000/orbital-dodge.html` to preview the games.

No install or build step is required.

## Project Files

- `index.html` - Single-page portfolio markup and theme bootstrap.
- `styles.css` - Liquid Glass tokens, light/dark themes, status pills, ambient layer, and responsive layout.
- `script.js` - Theme persistence, navigation, scroll-spy, clipboard toast, and contact form behavior.
- `game.html` - Circuit Master game.
- `orbital-dodge.html` - Orbital Dodge game.
- `asset/pfp.png` - Portfolio portrait.

## Connect

<div align="center">
  <a href="https://linkedin.com/in/aswinmkumar" target="_blank">
    <img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://github.com/aswin-m-kumar" target="_blank">
    <img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="mailto:aswin2k03.mk@gmail.com" target="_blank">
    <img src="https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white" alt="Email" />
  </a>
</div>
