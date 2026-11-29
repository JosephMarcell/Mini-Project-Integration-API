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
- `src/components/services` berisi services untuk panggil API.

## Milestone 1: Integrasi API

1. Menampilkan daftar products dari API
   - Page nya pakai komponen `src/pages/AllProducts.jsx`. Untuk lihat komponennya saja pakai route  `/all-product`.
   - Halaman memanggil fungsi `getProductsByPage` dari `src/services/productApi.js`.
   - Hasilnya dikirim sebagai props ke komponen `ItemSection` untuk menampilkan data (title, gambar, harga).
2. Melihat detail tiap product
   - Pagenya pakai komponen `src/pages/ProductDetailPage.jsx`.
   - Halaman memanggil `getProductById` dengan id dari URL.
   - Menampilkan data lengkap product dari respon API.
3. Implementasi pagination
   - Dikerjakan di `src/pages/AllProducts.jsx` (state `currentPage` dan `itemsPerPage`, tombol prev/next, dan nomor halaman).
   - Logika pengambilan data per halaman ada di `getProductsByPage` (`src/services/productApi.js`).
   - `for()` loop membuat daftar id sebanyak `n` data per halaman, dibatasi `total`.
   - `getProductById` dipanggil untuk tiap id secara paralel dengan `Promise.all`.
   - Alasan penggunaan for: provider API hanya menyediakan endpoint GET berdasarkan all product atau id, sehingga di pagination, data difetch 1 per 1

## Milestone 2: React Authentication and Authorization

1. Register (Successful & Unsuccessful)
   - Service: `src/services/authApi.js` berisi fungsi `registerUser({ username, email, password })` untuk memanggil endpoint `POST https://fakestoreapi.com/users`.
   - Page: `src/pages/RegisterPage.jsx` berisi form registrasi (`username`, `email`, `password`), validasi input (field kosong, format email, dan panjang password minimal 6 karakter untuk skenario *unsuccessful*), serta state `loading`, `error`, dan `success` (skenario *successful* saat API membalas `201`).
   - Component:
     - `src/components/Button.jsx` diperbarui agar mendukung prop `to` (`<Link>` dari `react-router-dom`) dan `variant="outline"`.
     - `src/components/Header.jsx` ditambahkan tombol **Register** yang mengarah ke `/register`.
   - Route: menambahkan `<Route path="/register" element={<RegisterPage />} />` di `src/App.jsx`.

## Poin feedback dari Mas Fariz

1. Jadikan gambar sebagai props

## Penggunaan AI

- Generate assets
- Pembuatan README
