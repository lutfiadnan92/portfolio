# Adnan Lutfi Portfolio

Situs portofolio pribadi Adnan Lutfi, Software Engineer dengan fokus fullstack dan backend. Situs menggunakan satu dokumen HTML dan beberapa view JavaScript ES module. Router History API memperbarui konten tanpa reload penuh.

## Halaman dan route

- Beranda: `/`
- Portofolio: `/#/projects`
- Pengalaman: `/#/experience`
- Keahlian: `/#/skills`
- Kontak: `/#/contact`

Route menggunakan hash, jadi reload selalu meminta `index.html` dan dapat bekerja pada static hosting tanpa aturan rewrite.

## Menjalankan secara lokal

Halaman menggunakan ES module, jadi jalankan melalui web server lokal, bukan membuka file HTML langsung dengan `file://`.

Contoh dengan Python:

```bash
python -m http.server 8000
```

Kemudian buka <http://localhost:8000>.

## Struktur proyek

```text
.
├── index.html
├── assets/
│   ├── css/site.css
│   ├── images/
│   └── js/
│       ├── bootstrap.js
│       ├── portfolio.js
│       ├── data/
│       ├── views/
│       └── features/
├── DESIGN.md
└── README.md
```

- `assets/js/data/` menyimpan data proyek, pengalaman, dan keahlian.
- `assets/js/features/` menyimpan fitur tema, modal proyek, dan salin teks.
- `assets/js/portfolio.js` menggabungkan data dan fitur untuk Alpine.
- `assets/js/views/` menyimpan view tiap route dan header bersama sebagai template ES module.
- `assets/js/bootstrap.js` mengatur route SPA, navigasi History API, header, dan pendaftaran Alpine.js.
- `assets/images/` menyimpan pratinjau proyek.

## Mengubah konten

- Proyek, tautan demo, dan path gambar: `assets/js/data/projects.js`.
- Riwayat kerja: `assets/js/data/experiences.js`.
- Grup keahlian: `assets/js/data/skills.js`.
- Preferensi tema: `assets/js/features/theme.js`.
- Modal dan salin teks: `assets/js/features/projects.js`.
- Arah visual: `DESIGN.md`.

Gambar proyek harus disimpan di `assets/images/`. Modul proyek membangun URL gambar relatif terhadap lokasinya sendiri.

## Dependensi tampilan

Tailwind CSS dimuat melalui CDN, Alpine.js dimuat oleh `bootstrap.js`, dan font Inter serta JetBrains Mono dimuat dari Google Fonts. Koneksi internet diperlukan untuk memuat dependensi CDN dan font tersebut.
