# ARCADIA Game Store

Website e-commerce bertema game yang dibangun murni dengan HTML, CSS, dan JavaScript tanpa framework maupun library eksternal.

Demo live: https://mbtwin.github.io/arcadia-game-store/

## Pemenuhan Ketentuan

1. HTML - 5 halaman semantik (`index.html`, `produk.html`, `layanan.html`, `tentang.html`, `register.html`)
2. CSS - satu stylesheet custom (`css/style.css`) dengan tema dark gaming, animasi, dan layout responsif
3. JavaScript - `js/data.js` (data produk) dan `js/main.js` (semua interaksi)
4. Online via GitHub - di-hosting menggunakan GitHub Pages
5. 5 menu utama termasuk Register: Beranda, Produk, Layanan, Tentang, Register
6. Setiap menu utama memiliki 3 sub menu (dropdown):
   - Beranda: Promo Spesial, Rilis Terbaru, Paling Laris
   - Produk: Game PC, Game Konsol, Game Mobile
   - Layanan: Top Up Game, Voucher Game, Pre-Order
   - Tentang: Profil Toko, FAQ, Kontak Kami
   - Register: Buat Akun Baru, Masuk / Login, Member VIP
7. Tema game - toko game digital (game PC/konsol/mobile, top up, voucher, pre-order)
8. Desain responsif - tampilan menyesuaikan desktop, tablet, dan ponsel (hamburger menu di layar kecil)
9. Keindahan website - tema neon dark gaming, font Orbitron + Rajdhani, partikel animasi di hero, glassmorphism, hover glow, reveal on scroll

## Fitur JavaScript

- Keranjang belanja dengan `localStorage` (tambah, ubah jumlah, hapus, total otomatis, drawer samping)
- Checkout dengan pengecekan login dan nomor pesanan acak
- Register dengan validasi lengkap (nama, format email, panjang password, konfirmasi password, email duplikat)
- Login dan sesi tersimpan; menu Register berubah menjadi nama user setelah login, lengkap dengan tombol Keluar
- Pencarian, filter kategori, dan pengurutan produk secara real-time
- Simulator top up (pilih game, ID player, nominal, ringkasan harga)
- Hitung mundur (countdown) pre-order yang berjalan tiap detik
- FAQ accordion, validasi form kontak dan newsletter, animasi partikel canvas, reveal on scroll, tombol kembali ke atas, notifikasi toast

## Struktur Proyek

```
arcadia-game-store/
  index.html        Beranda (hero, promo, rilis terbaru, paling laris)
  produk.html       Katalog game + pencarian, filter, dan sortir
  layanan.html      Top up, voucher, pre-order
  tentang.html      Profil toko, FAQ, kontak
  register.html     Form daftar, login, paket member VIP
  css/style.css     Seluruh styling
  js/data.js        Data produk, voucher, nominal top up, pre-order
  js/main.js        Seluruh logika interaksi
```

## Menjalankan Secara Lokal

Buka `index.html` langsung di browser, atau jalankan server statis:

```
python3 -m http.server 8000
```

lalu akses http://localhost:8000

## Catatan

Semua judul game, harga, dan data toko bersifat fiktif dan dibuat untuk keperluan tugas pembelajaran web. Data akun dan keranjang hanya disimpan di `localStorage` browser (tidak ada backend).
