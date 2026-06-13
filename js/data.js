/* ============================================================
   ARCADIA GAME STORE - Data produk
   Semua game di bawah ini fiktif (dibuat untuk keperluan demo).
   Field `art` menunjuk ke ilustrasi SVG di js/art.js.
   ============================================================ */

const PRODUCTS = [
  {
    id: "g01",
    nama: "Cyber Nusantara 2077",
    kategori: "pc",
    genre: "RPG Open World",
    harga: 321000,
    hargaCoret: 459000,
    rating: 4.9,
    badge: "Terlaris",
    art: "cyber",
    g1: "#00e5ff",
    g2: "#7c4dff"
  },
  {
    id: "g02",
    nama: "Garuda Strike: Ops Merah",
    kategori: "pc",
    genre: "FPS Taktis",
    harga: 389000,
    hargaCoret: null,
    rating: 4.7,
    badge: "Baru",
    art: "fps",
    g1: "#ff2bd6",
    g2: "#ff6b35"
  },
  {
    id: "g03",
    nama: "Majapahit: Total Conquest",
    kategori: "pc",
    genre: "Strategi Real-Time",
    harga: 263000,
    hargaCoret: 329000,
    rating: 4.8,
    badge: null,
    art: "strategy",
    g1: "#f5a623",
    g2: "#d0021b"
  },
  {
    id: "g04",
    nama: "Senja di Svarga",
    kategori: "pc",
    genre: "Adventure Indie",
    harga: 119000,
    hargaCoret: null,
    rating: 4.6,
    badge: "Baru",
    art: "adventure",
    g1: "#ff9a8b",
    g2: "#6a11cb"
  },
  {
    id: "g05",
    nama: "Raden Legacy: Shadow of Java",
    kategori: "konsol",
    genre: "Action Adventure",
    harga: 729000,
    hargaCoret: null,
    rating: 4.9,
    badge: "Terlaris",
    art: "katana",
    g1: "#434343",
    g2: "#7c4dff"
  },
  {
    id: "g06",
    nama: "Komodo Kart Turbo",
    kategori: "konsol",
    genre: "Racing Party",
    harga: 374000,
    hargaCoret: 499000,
    rating: 4.5,
    badge: null,
    art: "racing",
    g1: "#00c853",
    g2: "#00e5ff"
  },
  {
    id: "g07",
    nama: "Samudra: Depths Unknown",
    kategori: "konsol",
    genre: "Survival Horror",
    harga: 559000,
    hargaCoret: null,
    rating: 4.4,
    badge: null,
    art: "horror",
    g1: "#0052d4",
    g2: "#43c6ac"
  },
  {
    id: "g08",
    nama: "Pencak Legends Arena",
    kategori: "konsol",
    genre: "Fighting",
    harga: 449000,
    hargaCoret: null,
    rating: 4.6,
    badge: "Baru",
    art: "fighting",
    g1: "#e53935",
    g2: "#ff9800"
  },
  {
    id: "g09",
    nama: "Bakso Tycoon",
    kategori: "mobile",
    genre: "Simulasi Bisnis",
    harga: 29000,
    hargaCoret: null,
    rating: 4.7,
    badge: null,
    art: "business",
    g1: "#ffb347",
    g2: "#ff5e62"
  },
  {
    id: "g10",
    nama: "Ojol Rush Saga",
    kategori: "mobile",
    genre: "Arcade Runner",
    harga: 19000,
    hargaCoret: null,
    rating: 4.8,
    badge: "Terlaris",
    art: "runner",
    g1: "#11998e",
    g2: "#38ef7d"
  },
  {
    id: "g11",
    nama: "Wayang Heroes 5v5",
    kategori: "mobile",
    genre: "MOBA",
    harga: 35000,
    hargaCoret: null,
    rating: 4.9,
    badge: "Terlaris",
    art: "moba",
    g1: "#7f00ff",
    g2: "#e100ff"
  },
  {
    id: "g12",
    nama: "Candi Quest Puzzle",
    kategori: "mobile",
    genre: "Puzzle Adventure",
    harga: 15000,
    hargaCoret: 25000,
    rating: 4.5,
    badge: null,
    art: "puzzle",
    g1: "#fc6076",
    g2: "#ff9a44"
  }
];

const VOUCHERS = [
  {
    id: "v50",
    nama: "Voucher ARCADIA 50.000",
    harga: 50000,
    bonus: "Bonus 2.000 Arcade Point",
    art: "voucher",
    g1: "#00e5ff",
    g2: "#0052d4"
  },
  {
    id: "v100",
    nama: "Voucher ARCADIA 100.000",
    harga: 100000,
    bonus: "Bonus 6.000 Arcade Point",
    art: "voucher",
    g1: "#7c4dff",
    g2: "#ff2bd6"
  },
  {
    id: "v300",
    nama: "Voucher ARCADIA 300.000",
    harga: 300000,
    bonus: "Bonus 25.000 Arcade Point",
    art: "voucher",
    g1: "#f5a623",
    g2: "#ff4d6d"
  }
];

const NOMINALS = [
  { id: "n1", label: "80 Gems", harga: 15000 },
  { id: "n2", label: "250 Gems", harga: 45000 },
  { id: "n3", label: "500 Gems", harga: 85000 },
  { id: "n4", label: "1.200 Gems", harga: 199000 }
];

const PREORDERS = [
  {
    nama: "Cyber Nusantara: Phantom Protocol",
    genre: "DLC Ekspansi - RPG",
    rilis: "2026-08-17T00:00:00+07:00",
    rilisLabel: "17 Agustus 2026",
    art: "preorder",
    g1: "#00e5ff",
    g2: "#1a2980"
  },
  {
    nama: "Garuda Strike 2",
    genre: "FPS Taktis - Sekuel",
    rilis: "2026-10-28T00:00:00+07:00",
    rilisLabel: "28 Oktober 2026",
    art: "preorder",
    g1: "#ff2bd6",
    g2: "#7c4dff"
  },
  {
    nama: "Nusantara Online",
    genre: "MMORPG",
    rilis: "2026-12-25T00:00:00+07:00",
    rilisLabel: "25 Desember 2026",
    art: "preorder",
    g1: "#38ef7d",
    g2: "#0052d4"
  }
];

const KATEGORI_LABEL = { pc: "PC", konsol: "Konsol", mobile: "Mobile" };
