import { Link } from "react-router-dom";
import { FiArrowLeft, FiMapPin } from "react-icons/fi";

export default function AuthLayout({ children }) {
  return (
    <main className="auth-page">
      <div className="auth-card">
        <section className="auth-panel" aria-label="Form autentikasi">
          <Link to="/" className="auth-brand" aria-label="Kembali ke KULMITALA">
            <img src="/kulmitala-mark.svg" alt="" width="38" height="44" />
            <span><strong>KULMITALA</strong><small>Teman perjalananmu</small></span>
          </Link>
          <Link to="/" className="auth-back"><FiArrowLeft size={16} /> Kembali ke beranda</Link>
          {children}
          <p className="auth-footer-note">Dengan KULMITALA, perjalanan terasa lebih ringan.</p>
        </section>

        <aside className="auth-visual" aria-label="Suasana camping di alam terbuka">
          <img src="/images/camp-hero/campsite.jpg" alt="Pagi yang cerah terlihat dari dalam tenda" />
          <div className="auth-visual-overlay" />
          <div className="auth-visual-content">
            <span className="auth-location"><FiMapPin size={14} /> Wanguk, Indramayu</span>
            <p>Perjalanan baru<br />selalu punya cerita.</p>
            <span>Siapkan perlengkapannya. Temukan jalannya.</span>
          </div>
          <span className="auth-photo-credit">Ruang terbaik ada di luar.</span>
        </aside>
      </div>
    </main>
  );
}
