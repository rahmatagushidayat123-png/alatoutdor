import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useOutlet } from "react-router-dom";
import { FiArrowRight, FiArrowUpRight, FiCompass, FiLayers, FiLock } from "react-icons/fi";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { ADMIN_NAVIGATION } from "../data/adminNavigation";
import { clearSession, getStoredUser } from "../lib/api";
import "./admin.css";

export default function AdminLayout({ children, user: suppliedUser, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [storedUser] = useState(getStoredUser);
  const [year] = useState(() => new Date().getFullYear());
  const user = suppliedUser || storedUser;
  const location = useLocation();
  const navigate = useNavigate();
  const outlet = useOutlet();
  const sidebarRef = useRef(null);
  const active = ADMIN_NAVIGATION.find((item) => item.path === location.pathname.replace(/\/$/, "")) || ADMIN_NAVIGATION[0];

  useEffect(() => {
    if (!mobileOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement;
    document.body.style.overflow = "hidden";
    const sidebar = sidebarRef.current.querySelector("aside");
    const focusables = () => [...sidebar.querySelectorAll('a[href], button:not([disabled])')].filter((element) => element.getClientRects().length);
    focusables()[0]?.focus();
    const handleKey = (event) => {
      if (event.key === "Escape") setMobileOpen(false);
      if (event.key === "Tab") {
        const elements = focusables();
        const first = elements[0];
        const last = elements[elements.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => { if (media.matches) setMobileOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      media.removeEventListener("change", closeOnDesktop);
      previousFocus?.focus();
    };
  }, [mobileOpen]);

  const handleLogout = () => {
    if (onLogout) return onLogout();
    clearSession();
    navigate("/login", { replace: true });
  };

  return (
    <div className={`admin-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <a href="#admin-content" className="admin-skip-link">Langsung ke konten</a>
      <div ref={sidebarRef}><AdminSidebar collapsed={collapsed} mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} onToggleCollapse={() => setCollapsed((value) => !value)} user={user} onLogout={handleLogout} /></div>
      <div className="admin-body" inert={mobileOpen ? true : undefined}>
        <AdminHeader user={user} title={active.label} onMenuToggle={() => setMobileOpen(true)} mobileOpen={mobileOpen} onLogout={handleLogout} />
        <main id="admin-content" className="admin-main" tabIndex={-1}>
          <div className="admin-page-heading"><div><p className="admin-page-kicker"><span /> KULMITALA workspace</p><h1>{active.label}</h1><p>{active.description}.</p></div><Link className="admin-website-button" to="/">Lihat website <FiArrowUpRight /></Link></div>
          {children ?? outlet ?? <AdminWorkspace active={active} user={user} />}
        </main>
        <footer className="admin-footer"><span>© {year} KULMITALA Outdoor</span><span><FiLock /> Ruang pengelolaan rental</span></footer>
      </div>
    </div>
  );
}

function AdminWorkspace({ active, user }) {
  if (active.path !== "/admin") return <section className="admin-module-placeholder"><span className="admin-welcome-icon"><active.icon /></span><h2>{active.label}</h2><p>Ruang {active.label.toLowerCase()} sudah disiapkan.<br />Konten dan data modul ini belum dihubungkan.</p><Link to="/admin" className="admin-primary-button">Kembali ke ringkasan <FiArrowRight /></Link></section>;
  return <>
    <section className="admin-welcome-panel">
      <div className="admin-welcome-copy"><span className="admin-welcome-icon"><FiCompass /></span><h2>Petualangan hebat,<br />dimulai dari pengelolaan yang baik.</h2><p>Selamat datang{user?.name ? `, ${user.name.split(" ")[0]}` : " di ruang admin"}. Siapkan perlengkapan, kelola penyewaan, dan bantu setiap perjalanan berjalan lancar.</p><Link to="/admin/pesanan" className="admin-primary-button">Kelola pesanan <FiArrowRight /></Link></div>
      <div className="admin-welcome-landscape" aria-hidden="true"><img src="/images/camp-hero/campsite.jpg" alt="" /><span className="admin-landscape-caption"><FiCompass /> Ruang untuk petualangan baru</span></div>
    </section>
    <div className="admin-section-heading"><div><h2>Mulai dari sini</h2><p>Semua kebutuhan operasional, dalam satu ruang.</p></div><FiLayers /></div>
    <div className="admin-quick-links">{ADMIN_NAVIGATION.slice(1).map(({ path, label, description, icon: Icon }) => <Link key={path} to={path} className="admin-quick-link"><span className="admin-quick-icon"><Icon /></span><h3>{label}</h3><p>{description}.</p><span className="admin-quick-action">Buka menu <FiArrowUpRight /></span></Link>)}</div>
    <div className="admin-setup-note"><FiLayers /><p><strong>Ruang kerja siap digunakan.</strong> Hubungkan halaman dan data operasional melalui layout ini. Modul pesanan, produk, dan pembayaran saat ini menampilkan area persiapan.</p></div>
  </>;
}
