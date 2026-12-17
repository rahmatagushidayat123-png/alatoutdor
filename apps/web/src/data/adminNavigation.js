import { FiBox, FiCreditCard, FiGrid, FiShoppingBag } from "react-icons/fi";

export const ADMIN_NAVIGATION = [
  { label: "Ringkasan", path: "/admin", icon: FiGrid, description: "Ruang kerja pengelolaan rental" },
  { label: "Pesanan", path: "/admin/pesanan", icon: FiShoppingBag, description: "Kelola perjalanan setiap penyewaan" },
  { label: "Produk & stok", path: "/admin/produk", icon: FiBox, description: "Atur perlengkapan untuk petualangan berikutnya" },
  { label: "Pembayaran", path: "/admin/pembayaran", icon: FiCreditCard, description: "Pantau pembayaran penyewaan" },
];
