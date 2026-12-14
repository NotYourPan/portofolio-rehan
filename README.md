# Portofolio — Muhammad Rayhan Adriansyah

Situs portofolio statis (HTML, CSS, JavaScript murni, tanpa build). Live: https://notyourpan.github.io/portofolio-rehan/

## Isi
- **Hero** — bola dunia interaktif (bisa diseret) dengan jalur dari Serang ke kota-kota di Indonesia. Mode gelap (default) dan terang.
- **Proyek** (tab):
  - **GeoMap Kantor Pos Indonesia** — demo: cari kantor pos, ketuk peta untuk mencari yang terdekat, detail lokasi, dan rute Google Maps. Data demo adalah contoh.
  - **Jemuran Otomatis Berbasis Sensor Hujan dan ESP32** — simulasi sensor (penggeser kebasahan) dan percakapan bot Telegram yang mengikuti logika firmware. Kode Wokwi ada di `proyek/jemuran-otomatis/`.
- **Tentang**, **Keahlian**, **Kontak**.

## Yang perlu disesuaikan
- `script.js` → `CONTACTS`: ganti email, GitHub, LinkedIn.
- `index.html`: status, peran, dan teknologi tiap proyek.

## Struktur
- `assets/land-dots.js` — titik daratan untuk globe (dari Natural Earth via world-atlas).
- `assets/jemuran-cover.jpg` — gambar sampul proyek jemuran.
