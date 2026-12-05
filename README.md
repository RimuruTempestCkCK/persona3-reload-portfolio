# Persona 3 Reload Portfolio

Website portofolio interaktif yang terinspirasi dari antarmuka **Pause Menu Persona 3 Reload** (ATLUS). Dibangun ulang sebagai Single Page Application (SPA) dengan **Svelte 5** dan **Vite**, lengkap dengan transisi *wavy ripple*, efek suara (*SFX*) latensi rendah, latar video dinamis, serta pemisahan data konten per halaman agar mudah dikustomisasi.

---

## Preview

### Desktop View
![Desktop Preview](screenshots/preview-desktop.jpg)

### Mobile View
![Mobile Preview](screenshots/preview-mobile.jpg)

---

## Fitur Utama

- **P3R Loading Screen** — Layar *NOW LOADING* dengan progress bar miring khas Persona 3 Reload.
- **Interactive Main Menu** — Menu bergaya miring dengan *SVG dynamic mask inversion*, video intro yang berpindah mulus ke video loop, serta dukungan navigasi mouse dan keyboard (`↑` / `↓` atau `W` / `S`, `Enter` / `Space`, `Esc`).
- **Transisi Wavy Ripple** — Efek transisi `clip-path` bergelombang yang mengembang dari posisi menu/kartu yang diklik menggunakan *Web Animations API*.
- **4 Halaman Utama + Detail Project**:
  - **PROJECT & PROJECT DETAIL** — Daftar project bergaya kartu *Social Link* dengan angka Romawi, serta halaman detail project langsung di dalam SPA tanpa reload halaman.
  - **SKILLS** — Daftar kemampuan yang dikelompokkan berdasarkan kategori tab beserta bar indikator level.
  - **ABOUT** — Kartu profil, foto, bio, dan kutipan.
  - **CONTACT** — Antarmuka bergaya *MAIL* pada ponsel P3R untuk akses cepat ke Gmail, LinkedIn, Instagram, dan GitHub.
- **Audio Engine Latensi Rendah** — Pemutaran SFX navigasi, konfirmasi, dan tutup menu menggunakan *Web Audio API* dengan fallback HTML5 `<audio>`.
- **Responsif** — Mendukung tampilan desktop, tablet, hingga mobile.
- **Mudah Diedit** — Seluruh teks, link, daftar project, dan skill dipisahkan ke file modular di dalam `src/data/`.

---

## Tech Stack

- **Framework UI:** [Svelte 5](https://svelte.dev/) (`^5.60.2`)
- **Build Tool & Bundler:** [Vite 8](https://vite.dev/) (`^8.4.1`) & `@sveltejs/vite-plugin-svelte` (`^7.3.3`)
- **Bahasa:** JavaScript (ES6+), HTML5, CSS3 (Custom Properties, `clip-path`, Keyframe Animations, Media Queries)
- **Grafis & Animasi:**
  - Inline **SVG** (*mask inversion* pada menu utama, header geometris, dan bingkai ponsel Contact)
  - **Web Animations API (WAAPI)** (`element.animate()` untuk transisi *wavy ripple*)
- **Audio:** **Web Audio API** (`AudioContext` buffer decoding) dengan fallback HTML5 `<audio>`
- **Tipografi:** Local OpenType Fonts (`Rodin Pro`, `NewRodin Pro`, `Skip Std B`) & Google Fonts (`Poppins`)

---

## Struktur Proyek

```text
persona3-reload-portfolio/
├── public/
│   ├── assets/          # Video background (.mp4), favicon, dan foto profil
│   ├── fonts/           # Font OTF & fonts.css
│   └── sfx/             # File audio efek suara (.wav / .mp3)
├── screenshots/         # Gambar preview untuk README (tidak ikut masuk ke dist/)
├── src/
│   ├── components/      # Komponen Svelte (MainMenu, ProjectScreen, SkillScreen, dll.)
│   ├── data/            # Data & teks terpisah per halaman
│   │   ├── site.js      # Pengaturan umum, nama profil, loading, & teks HUD
│   │   ├── menu.js      # Opsi menu utama & video intro/loop
│   │   ├── projects.js  # Daftar project & detail project
│   │   ├── skills.js    # Kategori & daftar skill
│   │   ├── about.js     # Profil, bio, & kutipan
│   │   └── contact.js   # Channel kontak (Gmail, LinkedIn, Instagram, GitHub)
│   ├── lib/
│   │   ├── audio.js     # Engine Web Audio API & fallback pool
│   │   └── transition.js# Kalkulasi polygon & animasi transisi WAAPI
│   ├── styles/
│   │   └── global.css   # Seluruh styling & breakpoint responsif
│   ├── App.svelte       # Root state, routing URL parameter, & keyboard handler
│   └── main.js          # Entry point mounting Svelte
├── index.html
├── package.json
├── svelte.config.js
└── vite.config.js       # Konfigurasi Vite (base: "./" untuk static deploy)
```

---

## Cara Menjalankan & Build

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Jalankan mode development:**
   ```bash
   npm run dev
   ```

3. **Build untuk production (deploy ke `public_html` / static hosting):**
   ```bash
   npm run build
   ```
   Hasil build statis akan tersedia di folder `dist/`. Upload seluruh isi folder `dist/` (`index.html`, `assets/`, `fonts/`, `sfx/`) ke `public_html/` di hosting Anda.

4. **Preview hasil production build secara lokal:**
   ```bash
   npm run preview
   ```
