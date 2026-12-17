export const CATEGORY_LABELS = {
  tenda: "Tenda",
  carrier: "Carrier & Tas",
  "sleeping-bag": "Sleeping Bag",
  "alat-masak": "Alat Masak",
  penerangan: "Penerangan",
  aksesoris: "Aksesoris",
};

// TODO: ganti dengan data dari API kamu
export const SAMPLE_PRODUCTS = [
  { id: 1, name: "Tenda Dome 4 Orang", category: "Tenda", tag: "Terlaris", price: 45000, stock: 8, image: "/products/tenda-kap2.jpg" },
  { id: 2, name: "Carrier 60L", category: "Carrier & Tas", tag: "Nyaman", price: 25000, stock: 12, image: "/products/tas.png" },
  { id: 3, name: "Sleeping Bag Polar", category: "Sleeping Bag", tag: "Hangat", price: 15000, stock: 0, image: "/products/tent.png" },
  { id: 4, name: "Kompor Portable + Gas", category: "Alat Masak", tag: "Praktis", price: 12000, stock: 15, image: "/products/kompor.jpg" },
  { id: 5, name: "Headlamp 300 Lumen", category: "Penerangan", tag: "Terang", price: 8000, stock: 20, image: "/products/chair.png" },
  { id: 6, name: "Trekking Pole (sepasang)", category: "Aksesoris", tag: "Ringan", price: 10000, stock: 10, image: "/products/treking%20pol.jpg" },
];

export const PACKAGES = [
  {
    id: "hemat",
    name: "Paket Hemat",
    desc: "Untuk 2 orang, camping santai satu malam.",
    price: 85000,
    items: ["Tenda dome 2P", "2 sleeping bag", "2 matras", "Headlamp"],
  },
  {
    id: "keluarga",
    name: "Paket Keluarga",
    desc: "Lengkap untuk 4 orang, nyaman sampai pagi.",
    price: 165000,
    featured: true,
    items: ["Tenda family 4P", "4 sleeping bag", "Kompor + gas", "Lampu tenda", "Meja & kursi lipat"],
  },
  {
    id: "pendaki",
    name: "Paket Pendaki",
    desc: "Ringan dan siap untuk jalur panjang.",
    price: 120000,
    items: ["Carrier 60L", "Tenda ultralight", "Sleeping bag", "Trekking pole"],
  },
];

export const RENTER_STEPS = [
  "Daftar akun",
  "Login",
  "Pilih alat dan buat pesanan",
  "Lihat pesanan",
];

export const ADMIN_STEPS = [
  "Mengelola produk dan stok",
  "Mengatur harga sewa",
  "Memeriksa pembayaran",
  "Mencatat pengembalian alat",
];

export const HERO_PERKS = [
  "Dicek sebelum berangkat",
  "Harga transparan",
  "Bisa ambil di lokasi",
];