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

- `src/components/` berisi komponen UI (Button, Header, Hero, ItemCard, ItemSection, FeaturedProduct, ProtectedRoute, Footer).
- `src/pages/` berisi halaman aplikasi (HomePage, AllProducts, ProductDetailPage, RegisterPage, LoginPage, UsersPage, UserDetailPage).
- `src/services/` berisi services untuk panggil API (`productApi.js`, `authApi.js`, `userApi.js`).
- `src/context/` berisi state global autentikasi (`AuthContext.jsx`).
- `src/data/marketplace.js` berisi teks dan data statis marketplace.
- `public/assets/` berisi gambar dan ikon.

## Petunjuk Penggunaan

1. Melihat daftar produk dan pagination
   - Buka `/all-product` atau `/` pada section All Products.
2. Melihat detail tiap produk
   - Klik salah satu card produk di `/all-product`, atau buka langsung `http://localhost:5173/all-product/<id>` (contoh: `http://localhost:5173/all-product/1`).
3. Register
   - Klik tombol Register di header.
   - Skenario berhasil:
     - Username: `user`
     - Email: `user@email.com`
     - Password: `1234567`
   - Skenario gagal:
     - Username: `user`
     - Email: `useremail.com`
     - Password: `123`
4. Login
   - Klik tombol Login di header.
   - Skenario berhasil (akun bawaan dari API):
     - Username: `johnd`
     - Password: `m38rmF$`
   - Skenario gagal:
     - Username: `haha`
     - Password: `123`
5. Users
   - List user: login terlebih dahulu, lalu buka `/users`.
   - Single user: klik salah satu card user di `/users`, atau buka `/users/1`.
6. Protected Routes
   - Halaman `/users` (dan `/users/:id`) tidak bisa dibuka sebelum login dan akan otomatis diarahkan ke `/login`.

## Milestone

<details>
<summary><strong>Milestone 1: Integrasi API</strong></summary>

1. Menampilkan daftar products dari API
   - Page nya pakai komponen `src/pages/AllProducts.jsx`. Untuk lihat komponennya saja pakai route `/all-product`.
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

</details>

<details>
<summary><strong>Milestone 2: React Authentication and Authorization</strong></summary>

1. Register (Successful & Unsuccessful)
   - Pagenya pakai `src/pages/RegisterPage.jsx` di route `/register` (`src/App.jsx`).
   - Formnya berisi input `username`, `email`, dan `password` dengan state `loading`, `error`, dan `success`.
   - Skenario unsuccessful dicek lewat validasi input (field kosong, format email, dan password minimal 6 karakter). Kalau valid, halaman memanggil `registerUser` di `src/services/authApi.js` ke `POST https://fakestoreapi.com/users` dan menampilkan pesan berhasil saat respon `201`.
   - Di `src/components/Button.jsx` ditambahkan prop `to` (pakai `<Link>`) dan `variant="outline"`, lalu dipakai untuk tombol Register di `src/components/Header.jsx` menuju `/register`.
2. Login (Successful & Unsuccessful)
   - Pagenya pakai `src/pages/LoginPage.jsx` di route `/login` (`src/App.jsx`).
   - Halaman memanggil `loginUser` di `src/services/authApi.js` ke `POST https://fakestoreapi.com/auth/login`.
   - Kalau input kosong atau server membalas `401`, pesan error tampil di form (unsuccessful). Kalau cocok (misalnya `johnd` / `m38rmF$`), token dari respon disimpan dan halaman diarahkan ke `/`.
   - Status login dan `token` disimpan di `src/context/AuthContext.jsx` (`AuthProvider` & `useAuth`, dipasang di `src/main.jsx`) sekaligus ke `localStorage`, dengan fungsi `login()` dan `logout()`.
   - Di `src/components/Header.jsx`, tombol Login mengarah ke `/login` dan berganti jadi tombol Logout saat user sudah login.
3. List Users (Protected With Token)
   - Pagenya pakai `src/pages/UsersPage.jsx` di route `/users` (`src/App.jsx`), dengan link Users di `src/components/Header.jsx`.
   - Halaman mengambil `token` dari `useAuth()` lalu memanggil `getUsers(token)` di `src/services/userApi.js` ke `GET https://fakestoreapi.com/users` dengan header `Authorization: Bearer ${token}`.
   - Tiap user dirender memakai komponen reusable `src/components/ItemCard.jsx` (ditambah prop opsional `className`) yang menampilkan nama user dan mengarah ke `/users/:id`.
4. Single User (Protected With Token)
   - Pagenya pakai `src/pages/UserDetailPage.jsx` di route `/users/:id` (`src/App.jsx`).
   - Halaman membaca `id` dari URL lewat `useParams()` dan memanggil `getUserById(id, token)` di `src/services/userApi.js` ke `GET https://fakestoreapi.com/users/${id}` dengan header `Authorization: Bearer ${token}`.
   - Menampilkan detail user (ID, Nama, Email, Username, Password, Phone, City, Street, Number, Zipcode) dan link kembali ke `/users`.
5. Protected Routes
   - Dibuat di `src/components/ProtectedRoute.jsx` dengan membaca `isAuthenticated` dari `useAuth()`.
   - Route `/users` dan `/users/:id` di `src/App.jsx` dibungkus `<ProtectedRoute>`. Kalau belum login, user otomatis diarahkan ke `/login` memakai `<Navigate to="/login" replace />`.

</details>

<details>
<summary><strong>Milestone 3: Styling UI</strong></summary>

1. Menyatukan tombol ke `<Button />`
   - `src/components/Button.jsx` sekarang bisa dipakai untuk `<Link>`, `<a>`, maupun `<button>` biasa (mendukung `variant` dan `className`).
   - Dipakai untuk mengganti `<button>` terpisah di `ProductDetailPage.jsx` (Buy), `LoginPage.jsx` (Login), `RegisterPage.jsx` (Register), dan `Header.jsx` (Logout).

</details>

## Poin feedback dari Mas Fariz

1. Jadikan gambar sebagai props

## Penggunaan AI

- Generate assets
- Pembuatan README
