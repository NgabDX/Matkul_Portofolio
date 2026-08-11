# Design Specification: E-Portofolio UTS (3D Interactive & Futuristic)

**Owner**: Kadek Duika (Mahasiswa S1 Sistem Informasi - ITB STIKOM Bali)  
**Project**: Website E-Portofolio UTS (Draft Stage)  
**Date**: 2026-08-12  

---

## 1. Executive Summary & Objectives
Tujuan dari spesifikasi ini adalah merancang dan mendokumentasikan arsitektur website **E-Portofolio berbasis 3D Interactive** untuk kebutuhan Ulangan Tengah Semester (UTS) mata kuliah terkait. Website ini memadukan estetika futuristik berbasis WebGL (Three.js + GSAP) dengan penyampaian informasi akademis dan profesional yang lengkap, presisi, dan intuitif.

### Komponen Wajib (Mandatory):
1. **Biografi Profil**: Profil profesional Kadek Duika (Latar belakang Sistem Informasi, skill set, & peran).
2. **Tombol & Akses CV**: 
   - Tombol `[📄 Lihat CV]` yang memicu **Modal Preview CV Interaktif** (viewer serasi tanpa berpindah halaman).
   - Tombol `[📥 Download PDF]` yang secara langsung mengunduh/membuka file `cv.pdf`.

### Komponen Opsional Terpilih:
1. **Skills & Tech Stack Showcase**: Grid kartu keahlian terstruktur (Frontend, Backend, Tools, & Methodology).
2. **Projects Showcase**: Interactive cards dari proyek-proyek web & perangkat lunak yang telah dibangun.

---

## 2. Architecture & Design System

### 2.1 Visual Aesthetics & Themes
- **Style**: Dark Futuristic Glassmorphism (`backdrop-filter: blur(16px)`, border halus dengan opacity `rgba(255,255,255,0.18)`).
- **Color Palette**:
  - Background Base: Cosmic Dark `#0b0f19` / Deep Space `#060913`
  - Accent Primaries: Electric Cyan `#00f2fe`, Deep Violet `#4facfe`
  - Accent Glow: Neon Teal `#00e676`, Ice Blue `#80d8ff`
  - Text Primary: Pure White `#ffffff`, High-Contrast Silver `#e2e8f0`
  - Text Muted: Muted Slate `#94a3b8`
- **Typography**:
  - Headings: `Outfit`, sans-serif (Google Fonts)
  - Body & Microcopy: `Inter`, sans-serif (Google Fonts)

### 2.2 3D Canvas & Camera Motion (Three.js + GSAP)
- **3D Scene**: Constellation of floating particles, glowing nodes, & planetary spheres.
- **Scroll-Triggered Camera Journey**:
  - **Section 1 (Hero & Bio)**: Camera positioned at `(0, 0, 15)` facing central planetary core.
  - **Section 2 (Skills)**: Camera smoothly orbits to `(8, -5, 10)` with particle speedup.
  - **Section 3 (Projects)**: Camera translates to `(-8, -12, 12)` focusing on dynamic node network.
  - **Section 4 (Contact & Footer)**: Camera resets to high-angle cosmic overview `(0, -18, 20)`.

---

## 3. Detailed Component Breakdown

### 3.1 Fixed Header Navigation (`Navbar`)
- Brand Logo: `KADEK DUIKA` (dengan aksen glowing dot cyan).
- Navigation Links: `Home`, `About`, `Skills`, `Projects`, `CV`.
- Action CTA: Tombol `[📄 CV]` di sudut kanan atas dengan efek hover pulsing.

### 3.2 Hero & Biography Section
- **Greeting & Title**: "Halo, Saya Kadek Duika" — Web Developer & Sistem Informasi Student.
- **Bio Snippet**: Highlighting experience in E-Government (Prokompim Badung), Laravel, Next.js, and Three.js exploration.
- **Quick Details Grid**: Location (Badung, Bali), Email (`kadekduika08@gmail.com`), Campus (ITB STIKOM Bali).
- **Primary CTA Buttons**:
  - `[📄 Lihat CV Modal]` -> Trigger Modal Preview.
  - `[📥 Download PDF]` -> Direct Download `cv.pdf`.

### 3.3 Interactive CV Preview Modal
- Overlay semi-transparan ber-blur tinggi.
- Header Modal: Nama, Kontak, dan tombol Download PDF + Close (`✕`).
- Body Modal: Multi-tab/Structured document preview:
  - **Profil & Biografi Lengkap**
  - **Pendidikan**: ITB STIKOM Bali (2023-Sekarang), SMK TI Bali Global Denpasar (2020-2023), SMPN 5 Mengwi.
  - **Pengalaman Kerja**: 
    1. Dinas Prokompim Badung (Dokumentasi Pimpinan - Intern)
    2. PT Fore Coffee (Barista Part-Time)
    3. PT Solusi Sakti (Web Developer Intern)
  - **Keahlian & Bahasa**: React, Three.js, Laravel, Next.js, Python, Bahasa Indonesia, English, Bali.

### 3.4 Skills & Tech Stack Section
- Categorized Grid:
  - **Frontend & 3D**: React.js, Next.js, Three.js, HTML5/CSS3, UI/UX Design.
  - **Backend & Database**: Laravel Framework, Node.js, Python (Flask), MySQL.
  - **QA & Analytical**: Web Testing / Quality Assurance, Inventory Data Tracking, System Architecture.

### 3.5 Projects Showcase Section
- Dynamic Project Cards:
  1. **E-Government KALA System Map**: Pemetaan alur birokrasi & database (Dinas Prokompim Badung).
  2. **Python Vision Image Detection**: Purwarupa aplikasi web deteksi gambar dengan Flask, OpenCV & TensorFlow.
  3. **Family Business Inventory System**: Web inventaris pelacakan stok otomatis.
  4. **Pharmacy Management System**: Web app apotek berbasis data (SMK Final Project).

### 3.6 Footer Section
- Quick social media links (GitHub, LinkedIn, Email).
- Copyright & UTS Information badge.

---

## 4. Verification & Testing Criteria
- [ ] 3D WebGL Canvas runs smoothly at 60 FPS without memory leaks.
- [ ] Responsive layout down to mobile width (320px).
- [ ] CV Modal opens, closes cleanly via Esc/backdrop click, and PDF download triggers correctly.
- [ ] All personal information matches Kadek Duika's provided CV references precisely.
