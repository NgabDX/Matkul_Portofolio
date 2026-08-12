# 🌌 E-Portofolio UTS 3D WebGL — Kadek Duika

> **Draft E-Portofolio Berbasis Website 3D Interaktif**
> Dibuat untuk memenuhi Tugas Ujian Tengah Semester (UTS) — Mahasiswa S1 Sistem Informasi **ITB STIKOM Bali**.

---

## 📌 Deskripsi Proyek

Website ini adalah **E-Portofolio Berbasis 3D WebGL** interaktif yang dirancang untuk menampilkan profil profesional, rekam jejak akademik, keahlian teknis, dan portofolio proyek **I Kadek Duika Adi Sucipta** secara modern dan futuristik.

Menggabungkan teknologi grafis 3D **Three.js** dengan sistem kontrol animasi **GSAP (GreenSock)**, pengguna diajak melakukan perjalanan visual melintasi tata surya 3D, planet-planet futuristik, simulasi *Black Hole*, hingga formasi ~14.000 partikel 3D yang membentuk potret foto profil secara interaktif.

---

## ✨ Fitur Utama

- **🚀 3D Scroll-Driven Camera Journey**: Perjalanan kamera 3D interaktif di ruang angkasa yang menyesuaikan dengan seksi halaman yang sedang dibaca.
- **👤 HD 3D Particle Profile Portrait**: Formasi ~14.000 titik partikel 3D WebGL yang membentuk potret foto profil formal dengan warna presisi, dilengkapi fitur *360° Drag & Rotate*.
- **🕳️ Black Hole & Accretion Disk Physics**: Simulasi *Event Horizon* serba hitam dengan *photonic volumetric glow* dan ribuan partikel piringan akresi (*accretion disk*).
- **🪐 Planet-Planet 3D per Seksi**: Tata surya planet 3D yang menghiasi setiap seksi halaman (*Hero, Skills, Projects, Timeline, 3D Showcase*).
- **📋 Biografi & Dokumen CV Modal**: Pengaksesan profil lengkap serta fitur modal preview dan unduh dokumen resmi **CV (PDF)**.
- **💻 Responsive & Glassmorphism Design**: Antarmuka antariksa modern (*Dark Glassmorphism*) tanpa efek menyala berlebihan pada kartu UI.

---

## 🛠️ Stack Teknologi

- **Core & Build Tool**: [Vite](https://vitejs.dev/) + HTML5 + Vanilla JavaScript (ES6+)
- **3D Graphics Engine**: [Three.js](https://threejs.org/)
- **Animation & Motion**: [GSAP (GreenSock Animation Platform)](https://gsap.com/)
- **Styling**: Modern Vanilla CSS3 (Custom Design Tokens, Glassmorphism, CSS Grid & Flexbox)
- **Typography**: Google Fonts (*Outfit* & *Inter*)

---

## 📂 Struktur Direktori

```text
3DPortofolioWebsite/
├── index.html               # Struktur antarmuka & modal CV
├── package.json             # Dependensi proyek (Three.js, GSAP, Vite)
├── src/
│   ├── main.js              # Inisialisasi utama & event handler modal CV
│   ├── style.css            # Design system, variabel token & tata letak CSS
│   └── webgl/
│       ├── WebGLApp.js      # Main WebGL renderer & scene controller
│       ├── CameraPath.js    # Jalur kurva CatmullRom gerak kamera 3D
│       ├── Particles.js     # Engine partikel 3D foto profil & bintang
│       ├── Planets.js       # Objek planet 3D & Black Hole physics
│       └── portraitData.js  # Datasampel koordinat & warna 14.000 partikel 3D
└── README.md                # Dokumentasi proyek
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

1. **Clone repository ini:**
   ```bash
   git clone https://github.com/NgabDX/Matkul_Portofolio.git
   cd Matkul_Portofolio
   ```

2. **Install dependensi:**
   ```bash
   npm install
   ```

3. **Jalankan development server:**
   ```bash
   npm run dev
   ```

4. **Buka di browser:**
   Akses `http://localhost:3000/` (atau port yang aktif).

5. **Build untuk production:**
   ```bash
   npm run build
   ```

---

## 👨‍💻 Profil Pembuat

* **Nama**: I Kadek Duika Adi Sucipta
* **NIM / Jurusan**: S1 Sistem Informasi (Mahasiswa Tingkat Akhir)
* **Kampus**: ITB STIKOM Bali
* **Email**: kadekduika08@gmail.com
* **Lokasi**: Badung, Bali
