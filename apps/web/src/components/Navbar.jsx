import { useEffect, useRef, useState } from "react";
import { FiArrowUpRight, FiChevronDown, FiMenu, FiPackage, FiShoppingBag, FiUser, FiX } from "react-icons/fi";
import { GiBackpack, GiCampfire, GiCampingTent, GiFlashlight, GiSleepingBag } from "react-icons/gi";

const NAV_LINKS = [
  { label: "Paket camping", href: "/#paket" },
  { label: "Cara sewa", href: "/#cara" },
  { label: "Tentang kami", href: "/#tentang" },
];

const CATEGORIES = [
  { slug: "tenda", label: "Tenda", desc: "Dome, tunnel, family", Icon: GiCampingTent },
  { slug: "carrier", label: "Carrier & Tas", desc: "Teman membawa bekal", Icon: GiBackpack },
  { slug: "sleeping-bag", label: "Sleeping Bag", desc: "Istirahat lebih nyaman", Icon: GiSleepingBag },
  { slug: "alat-masak", label: "Alat Masak", desc: "Kompor, nesting, gas", Icon: GiCampfire },
  { slug: "penerangan", label: "Penerangan", desc: "Headlamp & lampu tenda", Icon: GiFlashlight },
  { slug: "aksesoris", label: "Aksesoris", desc: "Pelengkap perjalanan", Icon: FiPackage },
];

function CategoryDropdown({ onCategory }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const dismiss = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    const escape = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        ref.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("mousedown", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <div ref={ref} className="category-dropdown">
      <button type="button" className={`nav-link ${open ? "nav-link--active" : ""}`} aria-expanded={open} aria-controls="rental-categories" onClick={() => setOpen((value) => !value)}>Sewa alat <FiChevronDown size={14} className={open ? "rotate-180" : ""} /></button>
      {open && <div id="rental-categories" className="category-dropdown-panel">
        <div className="category-dropdown-grid">{CATEGORIES.map(({ slug, label, desc, Icon }) => <a key={slug} href="/#alat" onClick={() => { onCategory?.(slug); setOpen(false); }} className="category-dropdown-item"><span><Icon size={23} /></span><span><strong>{label}</strong><small>{desc}</small></span></a>)}</div>
        <a href="/#alat" className="category-dropdown-all" onClick={() => { onCategory?.(null); setOpen(false); }}>Jelajahi semua alat <FiArrowUpRight size={17} /></a>
      </div>}
    </div>
  );
}

export default function Navbar({ onCart, cartCount = 0, onAuth, onAdmin, onHistory, onOrders, onCategory, user }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const escape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };
    if (menuOpen) document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const requireLogin = (action) => () => {
    if (!user) onAuth?.("login");
    else action?.();
    closeMenu();
  };
  const goOrders = requireLogin(() => {
    if (onOrders) onOrders();
    else window.location.href = "/pesanan-saya";
  });

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <div className="page-container navbar-inner">
        <a href="/#beranda" aria-label="KULMITALA beranda" className="brand-lockup"><img src="/kulmitala-mark.svg" alt="" width="36" height="42" /><span><strong>KULMITALA</strong><small>Teman perjalananmu</small></span></a>
        <nav aria-label="Navigasi utama" className="desktop-navigation">
          <CategoryDropdown onCategory={onCategory} />
          {NAV_LINKS.map((link) => <a className="nav-link" key={link.href} href={link.href}>{link.label}</a>)}
          <button type="button" className="nav-link" onClick={goOrders}>Pesanan saya</button>
        </nav>
        <div className="navbar-actions">
          {user?.role === "ADMIN" && <button type="button" className="nav-admin" onClick={onAdmin}>Admin</button>}
          <button type="button" className="nav-account" aria-label={user ? "Buka akun" : "Masuk"} onClick={user ? onHistory : () => onAuth?.("login")}><FiUser size={17} /><span>{user ? user.name : "Masuk"}</span></button>
          <button type="button" className="nav-cart" aria-label="Buka keranjang sewa" onClick={requireLogin(onCart)}><FiShoppingBag size={19} />{cartCount > 0 && <span>{cartCount}</span>}</button>
          <button type="button" id="mobile-menu-toggle" className="nav-menu-toggle" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((value) => !value)}>{menuOpen ? <FiX size={21} /> : <FiMenu size={21} />}</button>
        </div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-navigation" aria-label="Navigasi ponsel">
        <p>Sewa perlengkapan</p>
        <div className="mobile-category-grid">{CATEGORIES.map(({ slug, label, Icon }) => <a key={slug} href="/#alat" onClick={() => { onCategory?.(slug); closeMenu(); }}><Icon size={22} />{label}</a>)}</div>
        {NAV_LINKS.map((link) => <a key={link.href} href={link.href} onClick={closeMenu}>{link.label}<FiArrowUpRight size={16} /></a>)}
        <button type="button" onClick={goOrders}>Pesanan saya <FiArrowUpRight size={16} /></button>
        {user && <button type="button" onClick={() => { onHistory?.(); closeMenu(); }}>Riwayat penyewaan</button>}
        {user?.role === "ADMIN" && <button type="button" onClick={() => { onAdmin?.(); closeMenu(); }}>Dashboard admin</button>}
      </nav>}
    </header>
  );
}
