# Digilapak

Landing page marketplace produk digital (e-book, template, source code, UI kit, dan preset) dibuat dengan React, Vite, dan Tailwind CSS.

## Menjalankan project

```bash
npm install
npm run dev
```

Build untuk production:

```bash
npm run build
```

## Struktur

- `src/components/` berisi komponen UI (Header, Hero, ItemSection, FeaturedProduct, Footer).
- `src/data/marketplace.js` berisi semua teks dan data produk. Ubah isi produk di sini.
- `public/assets/` berisi gambar dan ikon.

## Milestone 1: Integrasi API

- `src/pages/AllProducts.jsx` memanggil `ItemSection` dan mengisi card (title, gambar, harga) dari respon API `fakestoreapi.com`.
- `src/pages/ProductDetailPage.jsx` menampilkan halaman detail produk dengan data lengkap dari API.
- `src/services/productApi.js` berisi `getProductsByPage(page, limit, total)`. Fungsi ini membuat daftar id untuk satu halaman dengan `for()` loop (dari `(page - 1) * limit + 1` sampai `n` data per pagination, dibatasi `total`), lalu memanggil `getProductById` untuk tiap id secara paralel dengan `Promise.all`.

## Poin feedback dari Mas Fariz

1. Jadikan gambar sebagai props

## Penggunaan AI

- Generate assets
- Pembuatan README
