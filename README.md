# KampusMarket 🛍️

Aplikasi **marketplace jual-beli barang bekas mahasiswa** — proyek UAS Praktikum
Pemrograman Mobile (React Native + Expo). Data produk & simulasi login diambil
dari API publik [DummyJSON](https://dummyjson.com).

---

## ✨ Fitur

- **Login & Daftar Akun** dengan validasi form (nama, format email, panjang password).
- **Dua mode login**: akun lokal (tersimpan di perangkat) & login via **API DummyJSON**.
- **Katalog produk** memakai `FlatList` grid 2 kolom yang responsif.
- **Pencarian real-time** (debounce) + **filter kategori**.
- **Detail produk** dengan galeri gambar, harga, diskon, rating, & stok.
- **Wishlist** (tersimpan otomatis dengan AsyncStorage).
- **Navigasi tab bawah**: Katalog, Wishlist, Profil.
- **Status jaringan jelas**: memuat / berhasil / gagal (+ tombol "Coba Lagi"),
  aplikasi tidak crash saat error.

---

## 🧱 Teknologi

- Expo SDK 54 · React Native 0.81 · React 19
- React Navigation 7 (Native Stack + Bottom Tabs)
- AsyncStorage untuk penyimpanan lokal
- API: DummyJSON (`/products`, `/products/search`, `/products/categories`, `/auth/login`)

---

## 🚀 Cara Menjalankan

Butuh **Node.js 18+** dan aplikasi **Expo Go** di HP (Android/iOS).

```bash
# 1. Masuk ke folder proyek
cd KampusMarket

# 2. Install dependency
npm install

# 3. Jalankan
npx expo start
```

Setelah itu akan muncul **QR code** di terminal:

- **Android** → buka aplikasi *Expo Go* → *Scan QR code*.
- **iOS** → buka *Kamera* → arahkan ke QR → buka lewat *Expo Go*.
- **Emulator** → tekan `a` (Android) atau `i` (iOS) di terminal.

### Akun untuk mencoba

| Mode | Kredensial |
|------|------------|
| Login lokal (demo) | `demo@kampus.market` / `demo123` |
| Login via API | tekan tombol **"Masuk dengan Akun Demo (API DummyJSON)"** |
| Daftar sendiri | buat akun baru lewat halaman *Daftar* |

---

## 📁 Struktur Proyek

```
KampusMarket/
├── App.js                    # Root: provider + navigasi
├── index.js                  # Entry point Expo
├── app.json                  # Konfigurasi Expo
└── src/
    ├── api/api.js            # Semua request ke DummyJSON
    ├── theme/colors.js       # Palet warna
    ├── hooks/useDebounce.js  # Hook untuk debounce pencarian
    ├── context/
    │   ├── AuthContext.js     # State login (daftar/masuk/keluar)
    │   └── WishlistContext.js # State wishlist
    ├── components/           # Komponen reusable
    │   ├── AppButton.js
    │   ├── AppTextInput.js
    │   ├── SearchBar.js
    │   ├── CategoryChip.js
    │   ├── ProductCard.js
    │   └── StateView.js       # loading / error / empty
    ├── navigation/
    │   └── RootNavigator.js   # Auth gate + tab + stack detail
    └── screens/
        ├── LoginScreen.js
        ├── RegisterScreen.js
        ├── CatalogScreen.js
        ├── ProductDetailScreen.js
        ├── WishlistScreen.js
        └── ProfileScreen.js
```

---

## ✅ Pemenuhan Ketentuan UAS

| No | Aspek | Implementasi |
|----|-------|--------------|
| 1 | Layout (Flexbox) | 3 halaman (Login, Katalog, Detail) + layout responsif `useWindowDimensions` |
| 2 | Komponen | `AppButton`, `AppTextInput`, `ProductCard`, `SearchBar`, `CategoryChip`, `StateView` |
| 3 | Lists | Katalog & Wishlist memakai `FlatList` |
| 4 | State & Hooks | Pencarian debounce + filter kategori (`useState`, `useEffect`, `useCallback`) |
| 5 | Form | Validasi nama, email, & password di Login/Daftar |
| 6 | Navigasi | Tab bawah (Katalog/Wishlist/Profil) + gate login + Detail Produk |
| 7 | API | DummyJSON dengan status memuat/berhasil/gagal & anti-crash |

---

Dibuat untuk memenuhi tugas UAS Praktikum Pemrograman Mobile.
