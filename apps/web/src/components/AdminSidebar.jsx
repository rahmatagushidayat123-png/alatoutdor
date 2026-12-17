import { Link, NavLink } from "react-router-dom";
import { FiArrowUpRight, FiChevronLeft, FiChevronRight, FiLogOut, FiX } from "react-icons/fi";
import { ADMIN_NAVIGATION } from "../data/adminNavigation";

export default function AdminSidebar({ collapsed = false, mobileOpen = false, onClose, onToggleCollapse, user, onLogout }) {
  return (
    <>
      {mobileOpen && <button className="admin-sidebar-overlay" aria-label="Tutup navigasi" onClick={onClose} />}
      <aside id="admin-sidebar" aria-label="Navigasi admin" className={`admin-sidebar ${collapsed ? "is-collapsed" : ""} ${mobileOpen ? "is-open" : ""}`}>
        <div className="admin-brand-row">
          <Link to="/admin" className="admin-brand" onClick={onClose} aria-label="KULMITALA admin">
            <span className="admin-brand-mark"><img src="/kulmitala-mark.svg" alt="" /></span>
            <span className="admin-sidebar-label"><strong>KULMITALA</strong><small>Rental management</small></span>
          </Link>
          <button className="admin-mobile-close" onClick={onClose} aria-label="Tutup menu"><FiX /></button>
        </div>

        <div className="admin-workspace">
          <span className="admin-workspace-dot" />
          <span className="admin-sidebar-label"><strong>Ruang admin</strong><small>Kelola dari satu tempat</small></span>
          <span className="admin-workspace-tag admin-sidebar-label">Admin</span>
        </div>

        <p className="admin-nav-caption admin-sidebar-label">Kelola rental</p>
        <nav className="admin-navigation">
          {ADMIN_NAVIGATION.map(({ label, path, icon: Icon }) => (
            <NavLink key={path} to={path} end={path === "/admin"} onClick={onClose} title={collapsed ? label : undefined} className={({ isActive }) => `admin-nav-item ${isActive ? "is-active" : ""}`}>
              <Icon aria-hidden="true" /><span className="admin-sidebar-label">{label}</span><span className="admin-nav-active-mark" />
            </NavLink>
          ))}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-field-note admin-sidebar-label">
            <svg className="admin-mountain-lines" viewBox="0 0 220 65" fill="none" aria-hidden="true"><path d="M0 61 52 15 78 37 112 3 162 50 183 29 220 61M31 61 65 37 88 56 114 29 145 61M88 26 112 3 137 27 123 22 113 29 104 19 88 26" stroke="currentColor" strokeWidth="1.2" /></svg>
            <strong>Di balik setiap petualangan.</strong>
            <p>Perlengkapan terawat.<br />Perjalanan lebih berkesan.</p>
            <Link to="/">Lihat website <FiArrowUpRight /></Link>
          </div>
          <Link to="/" className="admin-nav-item admin-site-link" title="Kembali ke website"><FiArrowUpRight /><span className="admin-sidebar-label">Kembali ke website</span></Link>
          {onLogout && <button className="admin-nav-item admin-logout" onClick={onLogout} title="Keluar akun"><FiLogOut /><span className="admin-sidebar-label">Keluar akun</span></button>}
          <div className="admin-sidebar-account">
            <span className="admin-avatar">{(user?.name || "Admin").trim().slice(0, 2).toUpperCase()}</span>
            <span className="admin-sidebar-label"><strong>{user?.name || "Administrator"}</strong><small>Admin KULMITALA</small></span>
            <span className="admin-account-status admin-sidebar-label" title="Ruang admin" />
          </div>
        </div>
        <button className="admin-collapse-button" onClick={onToggleCollapse} aria-label={collapsed ? "Perluas sidebar" : "Ringkas sidebar"} aria-expanded={!collapsed} aria-controls="admin-sidebar">{collapsed ? <FiChevronRight /> : <FiChevronLeft />}</button>
      </aside>
    </>
  );
}
