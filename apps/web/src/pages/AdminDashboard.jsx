import { useEffect, useMemo, useState } from "react";
import {
  getOrders,
  getProducts,
  updateOrderStatus,
  verifyPayment,
} from "../lib/api.js";

const rupiah = (amount) => `Rp${Number(amount || 0).toLocaleString("id-ID")}`;
const statusLabel = {
  PENDING: "Menunggu",
  CONFIRMED: "Dikonfirmasi",
  RENTED: "Disewa",
  RETURNED: "Selesai",
  CANCELLED: "Dibatalkan",
};

export default function AdminDashboard({ user, onExit, onLogout }) {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [active, setActive] = useState("Ringkasan");
  const [error, setError] = useState("");
  const load = () =>
    Promise.all([getOrders(), getProducts()])
      .then(([nextOrders, nextProducts]) => {
        setOrders(nextOrders);
        setProducts(nextProducts);
      })
      .catch((requestError) => setError(requestError.message));
  useEffect(() => {
    load();
  }, []);
  const revenue = useMemo(
    () =>
      orders
        .filter((order) => order.paymentStatus === "PAID")
        .reduce((sum, order) => sum + order.totalAmount, 0),
    [orders],
  );
  const changeStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status);
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  const changePayment = async (id, status) => {
    try {
      await verifyPayment(id, status);
      await load();
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  const nav = ["Ringkasan", "Pesanan", "Produk & stok", "Pembayaran"];
  return (
    <div className="min-h-screen bg-[#f3f5ef] text-[#172018]">
      <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col bg-[#172018] p-5 text-white lg:flex">
        <div className="text-xl font-light tracking-wide">KULMITALA</div>
        <nav className="mt-8 grid gap-1">
          {nav.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`rounded-lg px-3 py-2.5 text-left text-sm ${active === item ? "bg-[#bbd66b] font-semibold text-[#172018]" : "text-white/65 hover:bg-white/10"}`}
            >
              {item}
            </button>
          ))}
        </nav>
        <button
          onClick={onExit}
          className="mt-auto text-left text-sm text-white/60 hover:text-white"
        >
          ← Kembali ke situs
        </button>
      </aside>
      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex items-center justify-between border-b border-[#dde4d9] bg-[#f3f5ef]/90 px-4 py-4 backdrop-blur sm:px-5 sm:py-5 lg:px-10">
          <div>
            <p className="text-xs text-[#7d887a]">Admin KULMITALA</p>
            <h1 className="mt-1 font-display text-2xl">{active}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onLogout}
              className="rounded-full border border-[#d2dbcf] bg-white px-4 py-2 text-sm text-[#53604f]"
            >
              Keluar
            </button>
            <span className="hidden rounded-full bg-white px-3 py-2 text-sm md:block">
              {user.name}
            </span>
          </div>
        </header>
        <nav
          aria-label="Menu admin"
          className="flex flex-wrap gap-2 border-b border-[#dde4d9] p-4 sm:p-5 lg:hidden"
        >
          {nav.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`rounded-lg px-3 py-2 text-sm ${active === item ? "bg-[#172018] text-white" : "bg-white text-[#53604f]"}`}
            >
              {item}
            </button>
          ))}
          <button onClick={onExit} className="px-3 py-2 text-sm underline">
            Kembali ke situs
          </button>
        </nav>
        <main className="mx-auto max-w-7xl p-4 sm:p-5 lg:p-10">
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-lg bg-[#fff1ed] p-3 text-sm text-[#b54b2d]"
            >
              {error}
            </p>
          )}
          {active === "Ringkasan" && (
            <Overview
              orders={orders}
              products={products}
              revenue={revenue}
              onOpen={setActive}
            />
          )}
          {active === "Pesanan" && (
            <OrdersTable
              orders={orders}
              onStatus={changeStatus}
              onPayment={changePayment}
            />
          )}
          {active === "Produk & stok" && <ProductsTable products={products} />}
          {active === "Pembayaran" && (
            <OrdersTable
              orders={orders.filter((order) => order.paymentStatus !== "PAID")}
              onStatus={changeStatus}
              onPayment={changePayment}
            />
          )}
        </main>
      </div>
    </div>
  );
}

function Overview({ orders, products, revenue, onOpen }) {
  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          ["Total pesanan", orders.length],
          ["Produk aktif", products.length],
          ["Pendapatan lunas", rupiah(revenue)],
          [
            "Menunggu bayar",
            orders.filter((order) => order.paymentStatus !== "PAID").length,
          ],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-2xl border border-[#dde4d9] bg-white p-5"
          >
            <p className="text-sm text-[#7b8677]">{label}</p>
            <p className="mt-2 font-display text-3xl">{value}</p>
          </div>
        ))}
      </div>
      <section className="mt-6 rounded-2xl border border-[#dde4d9] bg-white p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-[#7b8677]">Aktivitas terbaru</p>
            <h2 className="mt-1 font-display text-2xl">
              Pesanan dari database
            </h2>
          </div>
          <button
            onClick={() => onOpen("Pesanan")}
            className="text-sm font-semibold text-[#59764c]"
          >
            Lihat semua →
          </button>
        </div>
        <div className="mt-6">
          <OrdersTable orders={orders.slice(0, 5)} compact />
        </div>
      </section>
    </>
  );
}

function OrdersTable({ orders, onStatus, onPayment, compact = false }) {
  return (
    <div className="-mx-1 overflow-x-auto rounded-lg">
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead className="border-b border-[#e8ede5] text-xs text-[#8a9587]">
          <tr>
            <th className="pb-3">Pesanan</th>
            <th className="pb-3">Penyewa</th>
            <th className="pb-3">Total</th>
            <th className="pb-3">Status</th>
            <th className="pb-3">Pembayaran</th>
            {!compact && <th className="pb-3">Aksi</th>}
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="border-b border-[#f0f3ee]">
              <td className="py-4 font-medium text-[#59764c]">
                {order.orderNumber}
              </td>
              <td className="py-4">{order.user?.name || order.user?.email}</td>
              <td className="py-4">{rupiah(order.totalAmount)}</td>
              <td className="py-4">
                <span className="rounded-full bg-[#e8efdf] px-2.5 py-1 text-xs text-[#59764c]">
                  {statusLabel[order.status] || order.status}
                </span>
              </td>
              <td className="py-4">{order.paymentStatus}</td>
              {!compact && (
                <td className="space-x-2 py-4">
                  <select
                    aria-label={`Status ${order.orderNumber}`}
                    value={order.status}
                    onChange={(event) => onStatus(order.id, event.target.value)}
                    className="rounded border border-[#d2dbcf] bg-white px-2 py-1 text-xs"
                  >
                    <option value="PENDING">Menunggu</option>
                    <option value="CONFIRMED">Konfirmasi</option>
                    <option value="RENTED">Disewa</option>
                    <option value="RETURNED">Selesai</option>
                    <option value="CANCELLED">Batal</option>
                  </select>
                  {order.paymentStatus !== "PAID" && (
                    <button
                      onClick={() => onPayment(order.id, "PAID")}
                      className="rounded bg-[#172018] px-2 py-1 text-xs text-white"
                    >
                      Terima bayar
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
      {orders.length === 0 && (
        <p className="py-8 text-center text-sm text-[#7b8677]">
          Belum ada data pesanan.
        </p>
      )}
    </div>
  );
}

function ProductsTable({ products }) {
  return (
    <div className="rounded-2xl border border-[#dde4d9] bg-white p-4 sm:p-6">
      <h2 className="mb-5 font-display text-xl sm:text-2xl">
        Produk dan stok MySQL
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="border-b border-[#e8ede5] text-xs text-[#8a9587]">
            <tr>
              <th className="pb-3">Produk</th>
              <th className="pb-3">Kategori</th>
              <th className="pb-3">Total</th>
              <th className="pb-3">Tersedia</th>
              <th className="pb-3">Harga/hari</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product.id} className="border-b border-[#f0f3ee]">
                <td className="py-4 font-medium">{product.name}</td>
                <td className="py-4">{product.category}</td>
                <td className="py-4">{product.stock?.quantity || 0}</td>
                <td className="py-4">{product.stock?.available || 0}</td>
                <td className="py-4">{rupiah(product.price?.daily)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
