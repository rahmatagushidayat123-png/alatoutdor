import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiArrowUpRight, FiBell, FiCheck, FiChevronDown, FiChevronRight, FiLogOut, FiMenu, FiSearch, FiShield, FiX } from "react-icons/fi";
import { ADMIN_NAVIGATION } from "../data/adminNavigation";

export default function AdminHeader({ user, title = "Ringkasan", onMenuToggle, mobileOpen = false, onLogout }) {
  const [panel, setPanel] = useState(null);
  const [search, setSearch] = useState("");
  const [currentDate] = useState(() => new Date());
  const controls = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const closeOutside = (event) => {
      if (!controls.current?.contains(event.target)) {
        setPanel(null);
        setSearch("");
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setPanel(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closePanel = () => { setPanel(null); setSearch(""); };
  const matches = ADMIN_NAVIGATION.filter((item) => item.label.toLocaleLowerCase("id").includes(search.toLocaleLowerCase("id")));
  const date = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "short", year: "numeric" }).format(currentDate);

  return (
    <header className="admin-header" key={location.pathname}>
      <div className="admin-header-leading">
        <button className="admin-icon-button admin-menu-toggle" aria-label="Buka menu navigasi" aria-expanded={mobileOpen} aria-controls="admin-sidebar" onClick={onMenuToggle}><FiMenu /></button>
        <nav aria-label="Breadcrumb" className="admin-breadcrumb"><Link to="/admin">Ruang admin</Link><FiChevronRight aria-hidden="true" /><span aria-current="page">{title}</span></nav>
      </div>
      <div className="admin-header-controls" ref={controls}>
        <span className="admin-header-date">{date}</span>
        <div className="admin-header-popover-anchor admin-search-anchor">
          <button className={`admin-search-trigger ${panel === "search" ? "is-selected" : ""}`} aria-label="Cari menu admin" aria-expanded={panel === "search"} aria-controls="admin-search-panel" onClick={() => setPanel(panel === "search" ? null : "search")}><FiSearch /><span>Cari menu...</span><span className="admin-search-shortcut">⌕</span></button>
          {panel === "search" && <div id="admin-search-panel" className="admin-popover admin-search-panel">
            <label className="admin-search-field"><FiSearch /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari menu admin..." aria-label="Cari menu admin" /><button onClick={closePanel} aria-label="Tutup pencarian"><FiX /></button></label>
            <p className="admin-popover-caption">Navigasi cepat</p>
            {matches.length ? matches.map(({ path, label, icon: Icon }) => <Link key={path} to={path} onClick={closePanel} className="admin-search-result"><Icon /><span>{label}</span><FiChevronRight /></Link>) : <p className="admin-empty-search">Menu tidak ditemukan. Coba kata lain.</p>}
          </div>}
        </div>
        <div className="admin-header-popover-anchor">
          <button className={`admin-icon-button ${panel === "notifications" ? "is-selected" : ""}`} aria-label="Notifikasi" aria-expanded={panel === "notifications"} aria-controls="admin-notification-panel" onClick={() => setPanel(panel === "notifications" ? null : "notifications")}><FiBell /></button>
          {panel === "notifications" && <div id="admin-notification-panel" className="admin-popover admin-notification-panel"><div className="admin-popover-heading"><strong>Notifikasi</strong><span>0 baru</span></div><div className="admin-notification-empty"><span><FiCheck /></span><strong>Belum ada notifikasi</strong><p>Pemberitahuan terbaru akan tampil di sini saat tersedia.</p></div></div>}
        </div>
        <span className="admin-header-divider" />
        <div className="admin-header-popover-anchor">
          <button className="admin-profile-trigger" aria-label="Menu akun administrator" aria-expanded={panel === "account"} aria-controls="admin-account-panel" onClick={() => setPanel(panel === "account" ? null : "account")}><span className="admin-avatar">{(user?.name || "Admin").trim().slice(0, 2).toUpperCase()}</span><span className="admin-profile-copy"><strong>{user?.name || "Administrator"}</strong><small>Admin</small></span><FiChevronDown /></button>
          {panel === "account" && <div id="admin-account-panel" className="admin-popover admin-account-panel"><div className="admin-popover-account"><strong>{user?.name || "Administrator"}</strong><small>{user?.email || "Ruang pengelolaan KULMITALA"}</small></div><span className="admin-account-role"><FiShield /> Administrator</span><Link to="/" onClick={closePanel} className="admin-search-result"><FiArrowUpRight />Lihat website</Link>{onLogout && <button className="admin-search-result admin-account-logout" onClick={() => { closePanel(); onLogout(); }}><FiLogOut />Keluar akun</button>}</div>}
        </div>
      </div>
    </header>
  );
}
