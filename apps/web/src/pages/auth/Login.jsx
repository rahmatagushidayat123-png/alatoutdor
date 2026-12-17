import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowRight, FiEye, FiEyeOff, FiLock, FiMail } from "react-icons/fi";
import AuthLayout from "../../layouts/AuthLayout";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    setNotice(
      "Tampilan login siap. Sambungkan API autentikasi untuk mengaktifkan masuk akun.",
    );
  };

  return (
    <AuthLayout>
      <div className="auth-form-wrap">
        <p className="auth-eyebrow">Selamat datang kembali</p>
        <h1>Masuk ke akunmu.</h1>
        <p className="auth-description">
          Lanjutkan rencana perjalanan dan lihat pesanan sewamu.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            <span>Alamat email</span>
            <span className="auth-input-wrap">
              <FiMail size={18} />
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="nama@email.com"
                required
              />
            </span>
          </label>
          <label className="auth-field">
            <span>Kata sandi</span>
            <span className="auth-input-wrap">
              <FiLock size={18} />
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                placeholder="Masukkan kata sandi"
                minLength={8}
                required
              />
              <button
                className="auth-password-toggle"
                type="button"
                aria-label={
                  showPassword
                    ? "Sembunyikan kata sandi"
                    : "Tampilkan kata sandi"
                }
                onClick={() => setShowPassword((value) => !value)}
              >
                {showPassword ? <FiEyeOff size={18} /> : <FiEye size={18} />}
              </button>
            </span>
          </label>
          <div className="auth-form-options">
            <label className="auth-checkbox">
              <input type="checkbox" name="remember" />
              <span>Ingat saya</span>
            </label>
            <a href="mailto:halo@KULMITALA.id?subject=Bantuan%20akses%20akun">
              Lupa kata sandi?
            </a>
          </div>
          {notice && (
            <p className="auth-notice" role="status">
              {notice}
            </p>
          )}
          <button className="auth-submit" type="submit">
            Masuk <FiArrowRight size={18} />
          </button>
        </form>

        <p className="auth-switch">
          Belum punya akun? <Link to="/register">Daftar sekarang</Link>
        </p>
        <p className="auth-helper">
          Belum bisa masuk?{" "}
          <a href="mailto:halo@KULMITALA.id">Hubungi tim kami</a>
        </p>
      </div>
    </AuthLayout>
  );
}
