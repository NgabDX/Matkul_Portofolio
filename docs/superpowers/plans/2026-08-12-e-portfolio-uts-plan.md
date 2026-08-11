# E-Portofolio UTS Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a high-end 3D Interactive UTS E-Portfolio website for Kadek Duika featuring mandatory biography and CV access (modal preview + PDF download) plus skills and project showcases using Vite, Three.js, and GSAP.

**Architecture:** WebGL 3D canvas background with scroll-triggered GSAP camera movements. Foreground overlay built with dark glassmorphism styling, responsive layout, modal CV preview system, and interactive card components.

**Tech Stack:** HTML5, Vanilla CSS3 (Glassmorphism & Flexbox/Grid), JavaScript (ES Modules), Three.js, GSAP & ScrollTrigger, Vite.

## Global Constraints
- Target User: Kadek Duika (S1 Sistem Informasi ITB STIKOM Bali student)
- Mandatory Sections: Biografi Profil & Tombol/Akses CV (preview & PDF download)
- Optional Sections: Skills & Tech Stack Grid, Projects Showcase, Experience & Education Timeline
- Color Palette: Base `#0b0f19`, Cyan `#00f2fe`, Violet `#4facfe`
- Typography: Google Fonts `Outfit` & `Inter`

---

### Task 1: Setup HTML Base, Assets & Design System Tokens

**Files:**
- Modify: `index.html`
- Create: `public/cv.pdf` (sample valid PDF asset for download testing)
- Modify: `src/style.css`

**Interfaces:**
- Consumes: Google Fonts (`Outfit` & `Inter`), FontAwesome / Lucide SVG icons.
- Produces: CSS variables, base typography, and semantic HTML outline.

- [ ] **Step 1: Update `index.html` with Google Fonts, Meta SEO, and semantic container structure**

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kadek Duika | E-Portofolio UTS</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;600;700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/src/style.css" />
</head>
<body>
  <canvas id="webgl-canvas"></canvas>
  <div id="app"></div>
</body>
</html>
```

- [ ] **Step 2: Create CSS Design Tokens in `src/style.css`**

```css
:root {
  --bg-dark: #0b0f19;
  --bg-card: rgba(15, 23, 42, 0.65);
  --border-glass: rgba(255, 255, 255, 0.12);
  --accent-cyan: #00f2fe;
  --accent-violet: #4facfe;
  --text-main: #ffffff;
  --text-muted: #94a3b8;
  --font-heading: 'Outfit', sans-serif;
  --font-body: 'Inter', sans-serif;
}
```

- [ ] **Step 3: Commit Task 1**

```bash
git add index.html src/style.css public/cv.pdf
git commit -m "feat: setup HTML semantic structure, Google Fonts, and design system tokens"
```

---

### Task 2: 3D Scene Refactoring & Scroll-Triggered Camera Journey

**Files:**
- Modify: `src/webgl/WebGLApp.js`
- Modify: `src/webgl/Planets.js`
- Modify: `src/webgl/Particles.js`
- Modify: `src/main.js`

**Interfaces:**
- Consumes: Three.js `WebGLRenderer`, `PerspectiveCamera`, `Scene`, GSAP `ScrollTrigger`.
- Produces: Smooth 3D background with camera positions bound to page scroll.

- [ ] **Step 1: Update `src/webgl/WebGLApp.js` to expose camera waypoints for scroll triggers**

```javascript
// Expose camera movement function for GSAP scroll trigger
setCameraPosition(x, y, z, rx, ry) {
  this.camera.position.set(x, y, z);
  if (rx !== undefined) this.camera.rotation.x = rx;
  if (ry !== undefined) this.camera.rotation.y = ry;
}
```

- [ ] **Step 2: Initialize 3D App and set scroll animation listeners in `src/main.js`**

- [ ] **Step 3: Commit Task 2**

```bash
git add src/webgl/ src/main.js
git commit -m "feat: enhance WebGL 3D scene and camera scroll trigger integration"
```

---

### Task 3: Build Glassmorphism Navbar, Hero Section & Biografi

**Files:**
- Modify: `index.html`
- Modify: `src/style.css`
- Modify: `src/main.js`

**Interfaces:**
- Consumes: Biografi data of Kadek Duika.
- Produces: Hero UI section, navigation links, and primary CTA buttons (`[📄 Lihat CV]` & `[📥 Download PDF]`).

- [ ] **Step 1: Add Navbar & Hero HTML markup in `index.html`**
- [ ] **Step 2: Add Glassmorphism CSS styles for Hero & Cards in `src/style.css`**
- [ ] **Step 3: Commit Task 3**

```bash
git add index.html src/style.css
git commit -m "feat: implement glassmorphism navbar and hero biography section"
```

---

### Task 4: Implement Interactive CV Preview Modal

**Files:**
- Modify: `index.html`
- Modify: `src/style.css`
- Modify: `src/main.js`

**Interfaces:**
- Consumes: CV data (Education, Experience, Skills, Contact).
- Produces: Modal overlay with backdrop-blur, document view, and direct download triggering.

- [ ] **Step 1: Add CV Modal HTML structure in `index.html`**
- [ ] **Step 2: Style CV Modal with close buttons, tabs, and print/download action in `src/style.css`**
- [ ] **Step 3: Write modal open/close logic and PDF download handler in `src/main.js`**
- [ ] **Step 4: Commit Task 4**

```bash
git add index.html src/style.css src/main.js
git commit -m "feat: add interactive CV preview modal and PDF download handler"
```

---

### Task 5: Implement Skills & Tech Stack Section

**Files:**
- Modify: `index.html`
- Modify: `src/style.css`

**Interfaces:**
- Consumes: Skill items (React.js, Three.js, Laravel, Next.js, Python OpenCV, MySQL, UI/UX).
- Produces: Interactive skill cards with hover effects and category badges.

- [ ] **Step 1: Add Skills Section HTML structure in `index.html`**
- [ ] **Step 2: Add CSS grid and glowing hover animation in `src/style.css`**
- [ ] **Step 3: Commit Task 5**

```bash
git add index.html src/style.css
git commit -m "feat: add skills and tech stack grid section"
```

---

### Task 6: Implement Projects Showcase & Experience Timeline Section

**Files:**
- Modify: `index.html`
- Modify: `src/style.css`

**Interfaces:**
- Consumes: Project items (E-Government KALA, Image Detection App, Inventory System, Pharmacy System).
- Produces: Project cards and career timeline (2020 - 2026).

- [ ] **Step 1: Add Projects Grid and Timeline HTML in `index.html`**
- [ ] **Step 2: Add styling for Project Cards & Timeline in `src/style.css`**
- [ ] **Step 3: Commit Task 6**

```bash
git add index.html src/style.css
git commit -m "feat: add projects showcase and experience timeline section"
```

---

### Task 7: End-to-End Verification & Build Preview

**Files:**
- None (Verification task)

- [ ] **Step 1: Run Vite dev server and verify build**

```bash
npm run build
```

- [ ] **Step 2: Verify all interactive controls, CV modal, PDF download, and 3D animations**
- [ ] **Step 3: Final Commit**

```bash
git commit -m "chore: final polish and verification of E-Portfolio UTS draft"
```
