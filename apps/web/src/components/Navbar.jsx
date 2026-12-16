import { useState } from "react";
const Icon = ({ name, size = 18, stroke = 1.8 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    bag: (
      <>
        <path d="M6 8h12l1 13H5L6 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </>
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    spark: (
      <>
        <path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5M4 19h17" />
        <path d="m7 15 3-4 3 2 5-7" />
      </>
    ),
    boxes: (
      <>
        <path d="m3 7 9-4 9 4-9 4-9-4Z" />
        <path d="M3 7v10l9 4 9-4V7M12 11v10" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 6h16v14H4z" />
        <path d="M4 6a2 2 0 0 1 2-2h12M16 13h4" />
        <circle cx="16" cy="13" r=".5" fill="currentColor" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    settings: (
      <>
        <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
        <path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 1 1-4 0v-.2A2 2 0 0 0 5.8 18l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A2 2 0 0 0 1.6 12.1v-.2a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4-1.4v-.3a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a2 2 0 0 0 .2 2.2Z" />
      </>
    ),
  };
  return <svg {...common}>{paths[name]}</svg>;
};

function Logo({ dark = false }) {
  return (
    <div
      className={`flex items-center gap-2.5 ${dark ? "text-white" : "text-[#172018]"}`}
    >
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

function Navbar({ onCart, cartCount, onAuth, onAdmin, user, onHistory }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="absolute inset-x-0 top-0 z-20 border-b border-white/15 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto] items-center gap-3 px-5 py-4 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <a
          href="#beranda"
          aria-label="KULMITALA beranda"
          className="relative z-10 col-start-1 flex w-fit shrink-0 items-center"
        >
          <Logo dark />
        </a>
        <nav
          className={`${menuOpen ? "absolute left-4 right-4 top-[74px] flex" : "hidden"} col-span-2 col-start-1 flex-col gap-4 rounded-2xl bg-[#172018] p-5 text-sm lg:col-span-1 lg:col-start-2 lg:static lg:flex lg:flex-row lg:items-center lg:justify-center lg:gap-6 lg:bg-transparent lg:p-0`}
        >
          <a className="nav-link" href="#alat">
            Sewa alat
          </a>
          <a className="nav-link" href="#cara">
            Cara sewa
          </a>
          <a className="nav-link" href="#tentang">
            Tentang kami
          </a>
          <a className="nav-link whitespace-nowrap" href="/pesanan-saya">
            Pesanan saya
          </a>
          {user && (
            <button
              className="nav-link text-left lg:hidden"
              onClick={() => {
                onHistory();
                setMenuOpen(false);
              }}
            >
              Riwayat penyewaan
            </button>
          )}
          {user?.role === "ADMIN" && <button className="nav-link text-left lg:hidden" onClick={() => { onAdmin(); setMenuOpen(false); }}>Dashboard admin</button>}
          {!user && <button className="nav-link text-left lg:hidden" onClick={() => { onAuth("register"); setMenuOpen(false); }}>Daftar akun</button>}
        </nav>
        <div className="col-start-2 lg:col-start-3 flex min-w-0 items-center justify-self-end gap-2 sm:gap-2.5">
          {user?.role === "ADMIN" && <button className="hidden rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white lg:block" onClick={onAdmin}>Dashboard admin</button>}
          {user ? (
            <button
              className="flex max-w-32 truncate items-center gap-2 rounded-full border border-[#bbd66b]/60 px-3.5 py-2 text-sm text-[#d3e5a1] transition hover:border-white hover:bg-white hover:text-[#172018] lg:flex"
              onClick={onHistory}
            >
              <Icon name="user" size={16} /> {user.name}
            </button>
          ) : (
            <>
              <button
                className="hidden rounded-full px-3 py-2 text-sm text-white/80 transition hover:bg-white/10 hover:text-white lg:block"
                onClick={() => onAuth("register")}
              >
                Daftar
              </button>
              <button
                className="flex items-center gap-2 rounded-full border border-white/30 px-3.5 py-2 text-sm transition hover:border-white hover:bg-white hover:text-[#172018]"
                onClick={() => onAuth("login")}
              >
                <Icon name="user" size={16} /> Masuk
              </button>
            </>
          )}
          <button
            aria-label="Buka keranjang"
            className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#bbd66b] text-[#172018] transition hover:scale-105 hover:bg-white"
            onClick={onCart}
          >
            <Icon name="bag" size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#e36f45] px-1 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </button>
          <button
            aria-label="Buka menu"
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 lg:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={18} />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
