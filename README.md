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

- **Menampilkan daftar products dari API**: dikerjakan di `src/pages/AllProducts.jsx` (route `/all-product`). Halaman ini memanggil `getProductsByPage` dari `src/services/productApi.js`, lalu mengirim hasilnya ke `ItemSection` untuk menampilkan card (title, gambar, harga).
- **Melihat detail tiap product**: dikerjakan di `src/pages/ProductDetailPage.jsx` (route `/all-product/:id`). Halaman ini memanggil `getProductById` dengan id dari URL dan menampilkan data lengkap dari API.
- **Implementasi pagination**: dikerjakan di `src/pages/AllProducts.jsx` (state `currentPage` dan `itemsPerPage`, tombol prev/next dan nomor halaman). Logika pengambilan data per halaman ada di `getProductsByPage` pada `src/services/productApi.js`, yang memakai `for()` loop untuk membuat daftar id sebanyak `n` data per halaman (dibatasi `total`), lalu memanggil `getProductById` untuk tiap id secara paralel dengan `Promise.all`.

## Poin feedback dari Mas Fariz

1. Jadikan gambar sebagai props

## Penggunaan AI

- Generate assets
- Pembuatan README
