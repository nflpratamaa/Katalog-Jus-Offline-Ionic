# Katalog Produk Ionic - React

**Nama:** NAUFAL AULIA PRATAMA  
**NIM:** H1D023046  
**Mata Kuliah:** Pemrograman Mobile  

## 📱 Deskripsi Aplikasi

Aplikasi mobile katalog minuman jus dengan fitur keranjang belanja dan checkout simulasi berbasis **Ionic React**. Aplikasi ini menyediakan berbagai pilihan minuman segar mulai dari Jus, Milkshake, hingga Smoothies. Semua data disimpan secara lokal menggunakan LocalForage untuk mendukung penggunaan offline.

## ✨ Fitur Utama

### 1. List Produk ✅
- Tampilan grid 2 kolom responsive dengan gambar, nama, dan harga produk
- 12 produk minuman (Jus, Milkshake, Smoothies)
- Informasi stok tersedia untuk setiap produk
- Format harga dalam Rupiah (Rp)
- Button "Tambah ke Keranjang" untuk produk baru
- Kontrol quantity (+/-) langsung di card untuk produk yang sudah di keranjang
- Badge notifikasi real-time jumlah item di keranjang (icon header)

### 2. Keranjang Belanja (Persistent State) ✅
- Daftar produk yang ditambahkan ke keranjang dengan thumbnail
- Kontrol quantity (+/-) dengan update real-time
- Hapus item dari keranjang dengan konfirmasi
- Total harga otomatis ter-update di footer
- Total item counter di badge
- Data persistent menggunakan LocalForage (tidak hilang saat app ditutup)

### 3. Checkout Simulasi ✅
- Konfirmasi detail pesanan sebelum checkout
- Dialog success dengan animasi setelah checkout
- Clear cart otomatis setelah checkout berhasil
- Alert confirmation untuk mencegah aksi tidak sengaja

### 4. Penyimpanan Lokal (LocalForage) ✅
- Data produk di-manage dengan service layer
- Data keranjang persistent (tidak hilang saat app ditutup)
- LocalForage otomatis memilih storage engine terbaik (IndexedDB/WebSQL/localStorage)
- Sample data otomatis tersedia saat pertama kali buka

## 🏗️ Arsitektur - Service + Store Pattern

```
src/
├── models/              # TypeScript interfaces
│   ├── Product.ts       # Interface produk
│   └── CartItem.ts      # Interface cart item
├── services/            # Business logic layer
│   ├── ProductService.ts  # CRUD operations produk
│   └── CartService.ts     # Cart operations dengan LocalForage
├── stores/              # State management dengan Zustand
│   ├── useProductStore.ts # Global state produk
│   └── useCartStore.ts    # Global state keranjang
├── pages/               # Page components
│   ├── ProductListPage.tsx  # Halaman daftar produk
│   └── CartPage.tsx         # Halaman keranjang
├── components/          # Reusable components
│   └── ProductCard.tsx      # Card produk
├── theme/               # Ionic theming
│   └── variables.css
└── main.tsx            # Entry point
```

## 📦 Dependencies

```json
{
  "dependencies": {
    "@capacitor/app": "8.0.0",
    "@capacitor/core": "8.0.0",
    "@capacitor/haptics": "8.0.0",
    "@capacitor/keyboard": "8.0.0",
    "@capacitor/status-bar": "8.0.0",
    "@ionic/react": "^8.5.0",
    "@ionic/react-router": "^8.5.0",
    "ionicons": "^7.4.0",
    "localforage": "^1.10.0",
    "react": "19.0.0",
    "react-dom": "19.0.0",
    "react-router": "^5.3.4",
    "react-router-dom": "^5.3.4",
    "zustand": "^5.0.9"
  },
  "devDependencies": {
    "@capacitor/android": "8.0.0",
    "@capacitor/cli": "8.0.0",
    "@vitejs/plugin-react": "^4.0.1",
    "typescript": "~5.9.0",
    "vite": "^5.4.21"
  }
}
```

## 🍹 Katalog Produk Minuman

### Jus Series (Rp 8.000 - 12.000)
- Jus Jeruk - Rp 8.000 | Stok: 20
- Jus Jambu - Rp 8.000 | Stok: 20
- Jus Alpukat - Rp 10.000 | Stok: 18
- Jus Stroberi - Rp 12.000 | Stok: 15

### Milkshake Series (Rp 12.000 - 15.000)
- Milkshake Orange - Rp 12.000 | Stok: 25
- Milkshake Guava - Rp 12.000 | Stok: 12
- Milkshake Avocado - Rp 15.000 | Stok: 10
- Milkshake Strawberry - Rp 15.000 | Stok: 8

### Smoothies Series (Rp 15.000 - 18.000)
- Smoothies Orange - Rp 15.000 | Stok: 30
- Smoothies Guava - Rp 15.000 | Stok: 14
- Smoothies Avocado - Rp 18.000 | Stok: 16
- Smoothies Strawberry - Rp 18.000 | Stok: 22

## 🔧 Teknologi

- **Framework:** Ionic 8.5 + React 19
- **Bahasa:** TypeScript 5.9
- **State Management:** Zustand 5.0
- **Local Storage:** LocalForage 1.10
- **Routing:** React Router 5.3
- **Build Tool:** Vite 5.4
- **Native Runtime:** Capacitor 8.0
- **UI Components:** Ionic React Components
- **Icons:** Ionicons 7.4
- **Testing:** Cypress (E2E), React Testing Library (Unit)
- **Platform:** Android, iOS, Web

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js 18+ dan npm
- Android Studio (untuk Android)
- Xcode (untuk iOS, macOS only)

## 🚧 Tantangan dan Solusi

### 1. State Management dengan Zustand
**Tantangan:**
- Mengelola state global yang reaktif untuk produk dan keranjang
- Sinkronisasi state antara berbagai komponen
- Update UI otomatis saat data berubah

**Solusi:**
- Implementasi Zustand store dengan pattern yang clean dan modular
- Pisahkan store untuk produk (`useProductStore`) dan keranjang (`useCartStore`)
- Zustand otomatis trigger re-render saat state berubah tanpa boilerplate
- API yang sederhana: `const { cartItems, addToCart } = useCartStore()`

### 2. Persistensi Data dengan LocalForage
**Tantangan:**
- Data keranjang hilang saat aplikasi ditutup/refresh
- Handling async operations untuk storage
- Browser compatibility untuk berbagai storage engines

**Solusi:**
- Implementasi `CartService` dengan LocalForage untuk persistent storage
- LocalForage otomatis memilih engine terbaik (IndexedDB > WebSQL > localStorage)
- Load cart data dari storage saat app init menggunakan `useEffect`
- Async/await pattern untuk clean code dan error handling
- Cart data disimpan setiap kali ada perubahan (add, update, remove)

### 3. Ionic + React Integration
**Tantangan:**
- Setup Ionic components dengan React
- TypeScript configuration untuk Ionic components
- Routing dengan React Router di Ionic

**Solusi:**
- Import `@ionic/react` components yang sudah type-safe
- Configure `IonReactRouter` untuk navigation
- Gunakan `IonPage`, `IonHeader`, `IonContent` structure yang proper
- Setup Ionic lifecycle hooks (`ionViewWillEnter`, dll) jika diperlukan

### 4. Responsive Grid Layout
**Tantangan:**
- Layout 2 kolom yang konsisten di berbagai ukuran layar
- Card size yang proporsional dengan gambar
- Touch-friendly button sizes untuk mobile

**Solusi:**
- Gunakan Ionic Grid system dengan `IonGrid`, `IonRow`, `IonCol`
- Set `size="6"` untuk 2 kolom layout (50% width each)
- Responsive breakpoints: `sizeMd="6"` dan `sizeLg="4"` untuk tablet/desktop
- CSS flexbox untuk card internal layout
- Min-height untuk konsistensi card height

### 5. TypeScript Type Safety
**Tantangan:**
- Define types untuk Product dan CartItem yang kompleks
- Type inference untuk Zustand stores
- Type safety untuk Ionic components dan events

**Solusi:**
- Buat interface `Product` dan `CartItem` di folder `models/`
- Export dan import types di seluruh aplikasi
- Zustand otomatis infer types dari store definition
- Gunakan TypeScript strict mode untuk catch errors early
- Import icon types dari `ionicons/icons`

### 6. Build & Deployment
**Tantangan:**
- Setup Capacitor untuk native build
- Android SDK configuration (ANDROID_HOME)
- Gradle build errors dan dependencies

**Solusi:**
- Install `@capacitor/android` dan setup platform
- Create `local.properties` dengan path ke Android SDK
- Sync web assets dengan `npx cap sync android`
- Build APK dengan Android Studio atau Capacitor CLI
- Handle Gradle version compatibility (8.14+)

### 7. Image Assets & Performance
**Tantangan:**
- Loading 12 product images efficiently
- Image size optimization untuk mobile
- Fallback untuk failed image loads

**Solusi:**
- Organize images di `public/assets/images/`
- Reference dengan relative path dari public folder
- Browser automatically cache images
- Lazy loading images dengan native browser support
- Compress images untuk performa optimal (<200KB per image)

## 👨‍💻 Developer

**NAUFAL AULIA PRATAMA**  
NIM: H1D023046  
Universitas Jenderal Soedirman

---

⭐ **Star this repository if you find it helpful!**

📧 Contact: [Your Email]  
🔗 LinkedIn: [Your LinkedIn Profile]  
🐙 GitHub: [@nflpratamaa](https://github.com/nflpratamaa)
