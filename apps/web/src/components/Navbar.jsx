import { useEffect, useRef, useState } from "react";
import {
  FaArrowRight,
  FaBars,
  FaBoxOpen,
  FaChevronDown,
  FaShoppingBag,
  FaTimes,
  FaUser,
} from "react-icons/fa";
import {
  GiBackpack,
  GiCampfire,
  GiCampingTent,
  GiFlashlight,
  GiSleepingBag,
} from "react-icons/gi";

const NAV_LINKS = [
  { label: "Paket camping", href: "#paket" },
  { label: "Cara sewa", href: "#cara" },
  { label: "Tentang kami", href: "#tentang" },
];

const CATEGORIES = [
  { slug: "tenda", label: "Tenda", desc: "Dome, tunnel, family", Icon: GiCampingTent },
  { slug: "carrier", label: "Carrier & Tas", desc: "40L sampai 80L", Icon: GiBackpack },
  { slug: "sleeping-bag", label: "Sleeping Bag", desc: "Matras & hammock", Icon: GiSleepingBag },
  { slug: "alat-masak", label: "Alat Masak", desc: "Kompor, nesting, gas", Icon: GiCampfire },
  { slug: "penerangan", label: "Penerangan", desc: "Headlamp & lampu tenda", Icon: GiFlashlight },
  { slug: "aksesoris", label: "Aksesoris", desc: "Trekking pole, kursi, meja", Icon: FaBoxOpen },
];

function Logo() {
  return (
    <div className="flex items-center gap-2.5 text-white">
      <img
        src="/kulmitala-mark.svg"
        alt=""
        className="h-10 w-9 object-contain"
      />
      <span className="font-sans text-[1.25rem] font-light tracking-[.025em]">
        KULMITALA
      </span>
    </div>
  );
}

function CategoryDropdown({ onCategory }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const handleEsc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        className="nav-link flex items-center gap-1.5"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        Sewa alat
        <FaChevronDown
          size={11}
          className={`transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute left-1/2 top-full z-30 mt-4 w-[420px] -translate-x-1/2 rounded-2xl border border-white/10 bg-[#172018] p-3 shadow-2xl">
          <div className="grid grid-cols-2 gap-1">
            {CATEGORIES.map(({ slug, label, desc, Icon }) => (
              <a
                key={slug}
                href="#alat"
                onClick={() => {
                  onCategory?.(slug);
                  setOpen(false);
                }}
                className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-white/10"
              >
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#bbd66b]/15 text-[#bbd66b]">
                  <Icon size={20} />
                </span>
                <span>
                  <span className="block text-sm font-medium text-white">
                    {label}
                  </span>
                  <span className="block text-xs text-white/55">{desc}</span>
                </span>
              </a>
            ))}
          </div>
          <a
            href="#alat"
            onClick={() => setOpen(false)}
            className="mt-2 flex items-center justify-between rounded-xl bg-[#bbd66b] px-4 py-2.5 text-sm font-medium text-[#172018] transition hover:bg-white"
          >
            Lihat semua alat <FaArrowRight size={13} />
          </a>
        </div>
      )}
    </div>
  );
}

function Navbar({
  onCart,
  cartCount = 0,
  onAuth,
  onAdmin,
  onHistory,
  onOrders,
  onCategory,
  user,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Deteksi scroll: navbar jadi buram setelah halaman digulir
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll(); // cek posisi awal (misal reload di tengah halaman)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  // Aksi yang wajib login: kalau belum login, buka form login dulu
  const requireLogin = (action) => () => {
    if (!user) {
      onAuth?.("login");
      closeMenu();
      return;
    }
    action?.();
    closeMenu();
  };

  const goOrders = requireLogin(() => {
    if (onOrders) onOrders();
    else window.location.href = "/pesanan-saya";
  });

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-white transition-all duration-300 ${
        scrolled || menuOpen
          ? "bg-[#172018]/60 shadow-lg shadow-black/20 backdrop-blur-md supports-[backdrop-filter]:bg-[#172018]/50"
          : "bg-transparent"
      }`}
    >
      <div
        className={`border-b transition-colors duration-300 ${
          scrolled ? "border-white/10" : "border-white/15"
        }`}
      >
        <div
          className={`mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-5 transition-all duration-300 lg:grid-cols-[1fr_auto_1fr] lg:px-8 ${
            scrolled ? "py-2.5" : "py-4"
          }`}
        >
          {/* Logo */}
          <a
            href="#beranda"
            aria-label="KULMITALA beranda"
            className="relative z-10 col-start-1 flex w-fit shrink-0 items-center"
          >
            <Logo />
          </a>

          {/* Menu */}
          <nav
            className={`${
              menuOpen ? "absolute left-4 right-4 top-full mt-2 flex" : "hidden"
            } col-span-2 col-start-1 max-h-[75vh] flex-col gap-4 overflow-y-auto rounded-2xl bg-[#172018] p-5 text-sm lg:col-span-1 lg:col-start-2 lg:static lg:mt-0 lg:flex lg:max-h-none lg:flex-row lg:items-center lg:justify-center lg:gap-6 lg:overflow-visible lg:bg-transparent lg:p-0`}
          >
            {/* Desktop: dropdown kategori */}
            <div className="hidden lg:block">
              <CategoryDropdown onCategory={onCategory} />
            </div>

            {/* Mobile: kategori tampil langsung */}
            <div className="flex flex-col gap-3 lg:hidden">
              <span className="text-xs uppercase tracking-widest text-white/40">
                Sewa alat
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORIES.map(({ slug, label, Icon }) => (
                  <a
                    key={slug}
                    href="#alat"
                    onClick={() => {
                      onCategory?.(slug);
                      closeMenu();
                    }}
                    className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2.5 text-white/90"
                  >
                    <Icon size={18} className="text-[#bbd66b]" />
                    {label}
                  </a>
                ))}
              </div>
            </div>

            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                className="nav-link whitespace-nowrap"
                href={l.href}
                onClick={closeMenu}
              >
                {l.label}
              </a>
            ))}

            {/* Wajib login */}
            <button
              type="button"
              className="nav-link whitespace-nowrap text-left"
              onClick={goOrders}
            >
              Pesanan saya
            </button>

            {user && (
              <button
                className="nav-link text-left lg:hidden"
                onClick={() => {
                  onHistory?.();
                  closeMenu();
                }}
              >
                Riwayat penyewaan
              </button>
            )}
            {user?.role === "ADMIN" && (
              <button
                className="nav-link text-left lg:hidden"
                onClick={() => {
                  onAdmin?.();
                  closeMenu();
                }}
              >
                Dashboard admin
              </button>
            )}
          </nav>

          {/* Aksi user */}
          <div className="col-start-2 flex min-w-0 items-center gap-2 justify-self-end sm:gap-2.5 lg:col-start-3">
            {user?.role === "ADMIN" && (
              <button
                className="hidden rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white lg:block"
                onClick={onAdmin}
              >
                Dashboard admin
              </button>
            )}

            {user ? (
              <button
                className="flex max-w-32 items-center gap-2 truncate rounded-full border border-[#bbd66b]/60 px-3.5 py-2 text-sm text-[#d3e5a1] transition hover:border-white hover:bg-white hover:text-[#172018]"
                onClick={onHistory}
              >
                <FaUser size={14} /> {user.name}
              </button>
            ) : (
              <button
                className="flex items-center gap-2 rounded-full border border-white/30 px-3.5 py-2 text-sm transition hover:border-white hover:bg-white hover:text-[#172018]"
                onClick={() => onAuth?.("login")}
              >
                <FaUser size={14} /> Masuk
              </button>
            )}

            {/* Keranjang: wajib login */}
            <button
              aria-label="Buka keranjang sewa"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#bbd66b] text-[#172018] transition hover:scale-105 hover:bg-white"
              onClick={requireLogin(onCart)}
            >
              <FaShoppingBag size={16} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e36f45] px-1 text-[11px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              aria-label="Buka menu"
              className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 lg:hidden"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <FaTimes size={16} /> : <FaBars size={16} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;