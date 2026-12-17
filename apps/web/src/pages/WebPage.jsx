import { useEffect, useState } from "react";
import HomePage from "./HomePage.jsx";
import Navbar from "../components/Navbar.jsx";
import {
  createOrder,
  getOrders,
  getProducts,
  login,
  register,
} from "../lib/api.js";

const formatCurrency = (value) =>
  `Rp${Number(value || 0).toLocaleString("id-ID")}`;
const productImages = {
  Tenda: "/products/tent.png",
  Carrier: "/products/carrier.png",
  "Peralatan Masak": "/products/kompor.jpg",
};
const statusLabel = {
  PENDING: "Menunggu pembayaran",
  CONFIRMED: "Dikonfirmasi",
  RENTED: "Sedang disewa",
  RETURNED: "Selesai",
  CANCELLED: "Dibatalkan",
};

function Icon({ name, size = 18 }) {
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    bag: (
      <>
        <path d="M6 8h12l1 13H5L6 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
  };
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function mapProduct(product) {
  return {
    ...product,
    rates: product.price,
    price: product.price?.daily || 0,
    stock: product.stock?.available || 0,
    tag: product.stock?.available ? "Tersedia" : "Habis",
    image:
      product.imageUrl ||
      productImages[product.category] ||
      "/products/tent.png",
  };
}

function AuthModal({ mode, onClose, onSuccess, onModeChange }) {
  const [activeMode, setActiveMode] = useState(mode);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const user =
        activeMode === "login"
          ? await login(form.email.trim(), form.password)
          : await register({
              ...form,
              name: form.name.trim(),
              email: form.email.trim(),
            });
      onSuccess(user);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#172018]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={activeMode === "login" ? "Masuk akun" : "Daftar akun"}
        className="max-h-[92dvh] w-full max-w-md overflow-y-auto rounded-[1.7rem] bg-[#f7f8f3] p-5 shadow-2xl sm:p-7 md:p-9"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="section-kicker">KULMITALA account</p>
            <h2 className="mt-2 font-display text-3xl tracking-[-.04em] text-[#172018] sm:text-4xl">
              {activeMode === "login"
                ? "Selamat datang kembali."
                : "Buat akun perjalanan."}
            </h2>
          </div>
          <button
            aria-label="Tutup"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cad5c3]"
            onClick={onClose}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <p className="mt-4 text-sm leading-6 text-[#71806e]">
          {activeMode === "login"
            ? "Masuk untuk melihat pesanan dan melanjutkan checkout."
            : "Daftar untuk menyewa alat dan memantau pesanan."}
        </p>
        <form className="mt-7 grid gap-4" onSubmit={submit}>
          {activeMode === "register" && (
            <label className="field-label">
              Nama lengkap
              <input
                required
                minLength={2}
                autoComplete="name"
                value={form.name}
                onChange={(event) =>
                  setForm({ ...form, name: event.target.value })
                }
                placeholder="Nama lengkap"
              />
            </label>
          )}
          <label className="field-label">
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              placeholder="nama@email.com"
            />
          </label>
          {activeMode === "register" && (
            <label className="field-label">
              Nomor WhatsApp
              <input
                value={form.phone}
                onChange={(event) =>
                  setForm({ ...form, phone: event.target.value })
                }
                placeholder="0812 3456 7890"
              />
            </label>
          )}
          <label className="field-label">
            Kata sandi
            <input
              required
              minLength="8"
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
              placeholder="Minimal 8 karakter"
            />
          </label>
          {error && (
            <p
              role="alert"
              className="rounded-lg bg-[#fff1ed] px-3 py-2 text-sm text-[#b54b2d]"
            >
              {error}
            </p>
          )}
          <button
            disabled={loading}
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#172018] px-5 py-3.5 text-sm font-semibold text-white disabled:opacity-50"
            type="submit"
          >
            {loading
              ? "Memproses..."
              : activeMode === "login"
                ? "Masuk ke akun"
                : "Buat akun"}
            <Icon name="arrow" size={16} />
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-[#758070]">
          {activeMode === "login" ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
          <button
            className="font-semibold text-[#59764c] underline underline-offset-4"
            onClick={() => {
              setError("");
              const nextMode = activeMode === "login" ? "register" : "login";
              setActiveMode(nextMode);
              onModeChange(nextMode);
            }}
          >
            {activeMode === "login" ? "Daftar sekarang" : "Masuk di sini"}
          </button>
        </p>
      </div>
    </div>
  );
}

function CartDrawer({ cart, onClose, onRemove, onCheckout }) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty * item.days,
    0,
  );
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#172018]/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="flex h-[100dvh] w-full max-w-md flex-col bg-[#f7f8f3] p-4 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#dce3d7] pb-5">
          <div>
            <p className="section-kicker">Perjalananmu</p>
            <h2 className="mt-1 font-display text-3xl">Keranjang</h2>
          </div>
          <button
            aria-label="Tutup keranjang"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cad5c3]"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-5">
          {cart.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#758070]">
              Belum ada alat di keranjang.
            </p>
          ) : (
            <div className="grid gap-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex gap-3 rounded-2xl bg-white p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 rounded-xl object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-2">
                      <h3 className="font-medium">{item.name}</h3>
                      <button
                        aria-label={`Hapus ${item.name}`}
                        onClick={() => onRemove(item.id)}
                      >
                        <Icon name="close" size={15} />
                      </button>
                    </div>
                    <p className="mt-1 text-xs text-[#758070]">
                      {item.qty} unit · {item.days} hari
                    </p>
                    <p className="mt-3 text-sm font-semibold text-[#59764c]">
                      {formatCurrency(item.price * item.qty * item.days)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        {cart.length > 0 && (
          <div className="border-t border-[#dce3d7] pt-5">
            <div className="mb-4 flex justify-between text-sm">
              <span className="text-[#687365]">Perkiraan total</span>
              <strong className="text-lg">{formatCurrency(total)}</strong>
            </div>
            <button
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#172018] px-5 py-3.5 text-sm font-semibold text-white"
              onClick={onCheckout}
            >
              Lanjut isi data diri <Icon name="arrow" size={16} />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

function CheckoutModal({ user, cart, searchInfo, onClose, onConfirm }) {
  const [todayString] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  });
  const [form, setForm] = useState({
    startDate: searchInfo?.date >= todayString ? searchInfo.date : todayString,
    duration: searchInfo?.duration || "1",
    paymentMethod: "Transfer bank",
    notes: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const days = Number(form.duration);
  const rentalTotal = (item) => {
    const { daily, weekly, monthly } = item.rates;
    if (days >= 30)
      return (
        (Math.floor(days / 30) * monthly +
          Math.ceil((days % 30) / 7) * weekly) *
        item.qty
      );
    if (days >= 7) return Math.ceil(days / 7) * weekly * item.qty;
    return daily * days * item.qty;
  };
  const total = cart.reduce((sum, item) => sum + rentalTotal(item), 0);
  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    const start = new Date(`${form.startDate}T00:00:00Z`);
    const end = new Date(start);
    end.setUTCDate(start.getUTCDate() + days);
    try {
      await onConfirm({
        startDate: start.toISOString(),
        endDate: end.toISOString(),
        paymentMethod: form.paymentMethod,
        notes: form.notes,
        items: cart.map((item) => ({ productId: item.id, quantity: item.qty })),
      });
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#172018]/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <form
        className="max-h-[92dvh] w-full max-w-lg overflow-y-auto rounded-[1.7rem] bg-[#f7f8f3] p-5 shadow-2xl sm:p-7 md:p-9"
        onSubmit={submit}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <p className="section-kicker">Data penyewaan</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl">
              Konfirmasi pesanan.
            </h2>
          </div>
          <button
            type="button"
            aria-label="Tutup"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cad5c3]"
            onClick={onClose}
          >
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="mt-6 rounded-2xl bg-[#e8efdf] p-4 text-sm text-[#3e5838]">
          <div className="flex items-center gap-2 font-medium">
            <Icon name="user" size={16} /> {user.name}
          </div>
          <p className="mt-1 pl-6 text-[#6b7a67]">{user.email}</p>
        </div>
        <div className="mt-6 grid gap-4">
          <label className="field-label">
            Tanggal mulai
            <input
              required
              type="date"
              min={todayString}
              value={form.startDate}
              onChange={(event) =>
                setForm({ ...form, startDate: event.target.value })
              }
            />
          </label>
          <label className="field-label">
            Durasi sewa
            <select
              required
              value={form.duration}
              onChange={(event) =>
                setForm({ ...form, duration: event.target.value })
              }
            >
              <option value="1">1 hari</option>
              <option value="2">2 hari</option>
              <option value="3">3 hari</option>
              <option value="7">7 hari</option>
              <option value="14">14 hari</option>
              <option value="30">30 hari</option>
            </select>
          </label>
          <label className="field-label">
            Metode pembayaran
            <select
              required
              value={form.paymentMethod}
              onChange={(event) =>
                setForm({ ...form, paymentMethod: event.target.value })
              }
            >
              <option>Transfer bank</option>
              <option>QRIS</option>
              <option>Bayar di tempat</option>
            </select>
          </label>
          <label className="field-label">
            Catatan
            <textarea
              rows="3"
              value={form.notes}
              onChange={(event) =>
                setForm({ ...form, notes: event.target.value })
              }
              placeholder="Catatan tambahan (opsional)"
            />
          </label>
        </div>
        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg bg-[#fff1ed] px-3 py-2 text-sm text-[#b54b2d]"
          >
            {error}
          </p>
        )}
        <div className="mt-6 flex flex-col items-stretch justify-between gap-4 border-t border-[#dce3d7] pt-5 sm:flex-row sm:items-center">
          <strong className="text-xl">{formatCurrency(total)}</strong>
          <button
            disabled={loading || cart.length === 0}
            className="rounded-xl bg-[#172018] px-5 py-3.5 text-sm font-semibold text-white disabled:opacity-50"
          >
            {loading ? "Menyimpan..." : "Buat pesanan"}
          </button>
        </div>
      </form>
    </div>
  );
}

function HistoryDrawer({ orders, onClose, onShop }) {
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#172018]/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="flex h-[100dvh] w-full max-w-md flex-col bg-[#f7f8f3] p-4 shadow-2xl sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#dce3d7] pb-5">
          <div>
            <p className="section-kicker">Akun penyewa</p>
            <h2 className="mt-1 font-display text-3xl">Riwayat sewa</h2>
          </div>
          <button
            aria-label="Tutup riwayat"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#cad5c3]"
            onClick={onClose}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-5">
          {orders.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#758070]">
              Belum ada pesanan.
            </p>
          ) : (
            <div className="grid gap-3">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="rounded-2xl border border-[#dce3d7] bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#59764c]">
                        {order.orderNumber}
                      </p>
                      <h3 className="mt-1 font-medium">
                        {order.items
                          ?.map((item) => item.product.name)
                          .join(", ")}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#e8efdf] px-2.5 py-1 text-xs text-[#59764c]">
                      {statusLabel[order.status] || order.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#7b8677]">
                    <span>
                      {new Date(order.startDate).toLocaleDateString("id-ID")} ·{" "}
                      {order.items?.length || 0} item
                    </span>
                    <strong className="text-sm text-[#172018]">
                      {formatCurrency(order.totalAmount)}
                    </strong>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
        <button
          onClick={onShop}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#172018] px-5 py-3.5 text-sm font-semibold text-white"
        >
          Sewa alat lagi <Icon name="arrow" size={16} />
        </button>
      </aside>
    </div>
  );
}

function SuccessModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#172018]/60 p-4">
      <div className="w-full max-w-md rounded-[1.7rem] bg-[#f7f8f3] p-6 text-center shadow-2xl sm:p-9">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#bbd66b]">
          <Icon name="check" size={28} />
        </span>
        <p className="section-kicker mt-7">Pesanan tercatat</p>
        <h2 className="mt-2 font-display text-3xl sm:text-4xl">
          Menunggu pembayaran.
        </h2>
        <p className="mx-auto mt-4 max-w-xs break-words text-sm leading-6 text-[#758070]">
          Pesanan tersimpan di database. Admin akan memverifikasi pembayaran
          Anda.
        </p>
        <button
          onClick={onClose}
          className="mt-7 w-full rounded-xl bg-[#172018] px-5 py-3.5 text-sm font-semibold text-white"
        >
          Kembali menjelajah
        </button>
      </div>
    </div>
  );
}

export default function WebPage({
  user,
  onAuth,
  onLogout,
  onAdmin,
  initialAuthMode,
  onOpenAuth,
  onCloseAuth,
}) {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [cart, setCart] = useState([]);
  const [authMode, setAuthMode] = useState(initialAuthMode);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [pendingProduct, setPendingProduct] = useState(null);
  const [searchInfo, setSearchInfo] = useState(null);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const loadProducts = () =>
    getProducts().then((data) => {
      setProducts(data.map(mapProduct));
      setError("");
    });
  useEffect(() => {
    loadProducts()
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    setAuthMode(initialAuthMode);
  }, [initialAuthMode]);
  useEffect(() => {
    let cancelled = false;
    setOrders([]);
    if (user)
      getOrders()
        .then((data) => {
          if (!cancelled) setOrders(data);
        })
        .catch((requestError) => {
          if (!cancelled) setError(requestError.message);
        });
    else {
      setCart([]);
      setHistoryOpen(false);
      setCheckoutOpen(false);
    }
    return () => {
      cancelled = true;
    };
  }, [user?.id]);
  const openAuth = (mode) => {
    setAuthMode(mode);
    onOpenAuth(mode);
  };
  const addProduct = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if ((existing?.qty || 0) >= product.stock) {
      setToast("Jumlah melebihi stok yang tersedia.");
      return false;
    }
    setCart((current) =>
      existing
        ? current.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item,
          )
        : [...current, { ...product, qty: 1, days: 1 }],
    );
    setToast(`${product.name} ditambahkan ke keranjang`);
    window.setTimeout(() => setToast(""), 2500);
    return true;
  };
  const addToCart = (product) => {
    if (!user) {
      setPendingProduct(product);
      openAuth("login");
      return;
    }
    if (addProduct(product)) setCheckoutOpen("checkout");
  };
  const confirmAuth = (nextUser) => {
    setAuthMode(null);
    onAuth(nextUser);
    if (pendingProduct && nextUser.role !== "ADMIN") {
      addProduct(pendingProduct);
      setCheckoutOpen("checkout");
    }
    setPendingProduct(null);
  };
  const confirmCheckout = async (payload) => {
    await createOrder(payload);
    setCheckoutOpen(false);
    setCart([]);
    setSuccessOpen(true);
    try {
      const [latest] = await Promise.all([getOrders(), loadProducts()]);
      setOrders(latest);
    } catch (requestError) {
      setError(requestError.message);
    }
  };
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  return (
    <div className="min-h-screen bg-[#f7f8f3] font-sans text-[#172018]">
      <Navbar
        user={user}
        onHistory={() => setHistoryOpen(true)}
        onCart={() => setCheckoutOpen("cart")}
        cartCount={cartCount}
        onAuth={openAuth}
        onAdmin={onAdmin}
      />
      <HomePage
        products={products}
        onAdmin={onAdmin}
        onAdd={addToCart}
        searchInfo={searchInfo}
        onSearch={setSearchInfo}
      />
      {loading && (
        <div className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#172018] px-4 py-2 text-sm text-white">
          Memuat produk...
        </div>
      )}
      {error && (
        <div
          role="alert"
          className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 rounded-full bg-[#b54b2d] px-4 py-2 text-sm text-white"
        >
          {error}
        </div>
      )}
      {user && (
        <button
          onClick={onLogout}
          className="fixed bottom-5 right-5 z-40 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#59764c] shadow-lg"
        >
          Keluar
        </button>
      )}
      {checkoutOpen === "cart" && (
        <CartDrawer
          cart={cart}
          onClose={() => setCheckoutOpen(false)}
          onRemove={(id) =>
            setCart((current) => current.filter((item) => item.id !== id))
          }
          onCheckout={() => {
            if (!user) {
              setCheckoutOpen(false);
              openAuth("login");
            } else setCheckoutOpen("checkout");
          }}
        />
      )}
      {checkoutOpen === "checkout" && user && (
        <CheckoutModal
          user={user}
          cart={cart}
          searchInfo={searchInfo}
          onClose={() => setCheckoutOpen(false)}
          onConfirm={confirmCheckout}
        />
      )}
      {historyOpen && (
        <HistoryDrawer
          orders={orders}
          onClose={() => setHistoryOpen(false)}
          onShop={() => {
            setHistoryOpen(false);
            document
              .querySelector("#alat")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        />
      )}
      {authMode && (
        <AuthModal
          key={authMode}
          mode={authMode}
          onModeChange={openAuth}
          onClose={() => {
            setAuthMode(null);
            setPendingProduct(null);
            onCloseAuth();
          }}
          onSuccess={confirmAuth}
        />
      )}
      {successOpen && <SuccessModal onClose={() => setSuccessOpen(false)} />}
      {toast && (
        <div className="fixed bottom-5 left-4 right-4 z-[80] mx-auto flex w-fit max-w-[calc(100vw-2rem)] items-center justify-center gap-2 rounded-full bg-[#172018] px-5 py-3 text-center text-sm text-white shadow-xl">
          <Icon name="check" size={16} />
          {toast}
        </div>
      )}
    </div>
  );
}
