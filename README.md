# Dekoor Furniture – Landing Page

Deploy: https://skwn-frontend-dev-a-gilang-liswiyan.vercel.app/

Landing page sederhana untuk brand furniture, dibuat dengan HTML murni, Tailwind CSS (CDN), jQuery, Font Awesome, AOS (animate on scroll), dan sedikit CSS tambahan.

## 1. Kebutuhan Awal

- Browser web (Chrome, Edge, Firefox, Safari, dll.)
- Disarankan: server HTTP lokal (misalnya ekstensi **Live Server** di VS Code) supaya request API berjalan normal.

## 2. Struktur Proyek

- `index.html` – struktur utama halaman (hero, section keunggulan, partner, kategori, best seller, newsletter, footer), header responsif dengan navbar hamburger di mobile, serta import Tailwind, jQuery, Font Awesome, AOS, dan font Google.
- `script.js` – logika JavaScript:
  - mengambil data hero (judul dan harga) dari `https://jsonplaceholder.typicode.com`;
  - memuat daftar kategori;
  - membangun kartu produk "best seller" dari array gambar + data API dan mengatur navigasi slider dengan tombol panah;
  - merender tiga gambar preview di bagian "Furniture Sets Recommendations";
  - mengelola toggle navbar hamburger + overlay di mobile;
  - inisialisasi animasi scroll (AOS) dan mengatur lazy loading untuk gambar dinamis.
- `style.css` – style kecil tambahan untuk menyembunyikan scrollbar horizontal pada slider best seller (selepas itu navigasi memakai tombol panah).

## 3. Cara Menjalankan

1. Download atau clone folder proyek ini.
2. Buka folder di VS Code.
3. Install ekstensi **Live Server** (jika belum ada).
4. Pastikan semua file (`index.html`, `script.js`, `style.css`) berada di folder yang sama.
5. Di VS Code, klik kanan `index.html` → pilih **Open with Live Server**.
6. Browser akan terbuka (biasanya `http://127.0.0.1:5500`) dan halaman akan tampil beserta data dari API.

## 4. Kustomisasi

- Ubah teks dan gambar statis langsung di `index.html`.
- Ubah array dan logika API di `script.js` jika ingin menyesuaikan:
  - daftar produk best seller (gambar dan perhitungan harga);
  - gambar preview di sisi kiri section rekomendasi.
- Jika ingin mengubah perilaku scrollbar slider, edit aturan di `style.css`.

Tidak ada proses build khusus; cukup edit file dan refresh browser untuk melihat perubahan.