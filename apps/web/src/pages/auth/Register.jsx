import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiEye,
  FiEyeOff,
  FiLock,
  FiMail,
  FiPhone,
  FiUser,
} from "react-icons/fi";
import AuthLayout from "../../layouts/AuthLayout";

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    if (formData.get("password") !== formData.get("passwordConfirmation")) {
      setError("Konfirmasi kata sandi belum sama.");
      setNotice("");
      return;
    }
    setError("");
    setNotice(
      "Tampilan pendaftaran siap. Sambungkan API autentikasi untuk membuat akun.",
    );
  };

  return (
    <AuthLayout>
      <div className="auth-form-wrap auth-form-wrap--register">
        <p className="auth-eyebrow">Mulai perjalanan baru</p>
        <h1>Buat akun KULMITALA.</h1>
        <p className="auth-description">
          Daftar sekali, lalu siapkan perlengkapan untuk tujuan berikutnya.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label className="auth-field">
            <span>Nama lengkap</span>
            <span className="auth-input-wrap">
              <FiUser size={18} />
              <input
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Nama lengkapmu"
                minLength={2}
                required
              />
            </span>
          </label>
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
            <span>
              Nomor WhatsApp <small>(opsional)</small>
            </span>
            <span className="auth-input-wrap">
              <FiPhone size={18} />
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="08xx xxxx xxxx"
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
                autoComplete="new-password"
                placeholder="Minimal 8 karakter"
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
          <label className="auth-field">
            <span>Ulangi kata sandi</span>
            <span className="auth-input-wrap">
              <FiLock size={18} />
              <input
                type={showConfirmation ? "text" : "password"}
                name="passwordConfirmation"
                autoComplete="new-password"
                placeholder="Masukkan ulang kata sandi"
                minLength={8}
                required
              />
              <button
                className="auth-password-toggle"
                type="button"
                aria-label={
                  showConfirmation
                    ? "Sembunyikan konfirmasi kata sandi"
                    : "Tampilkan konfirmasi kata sandi"
                }
                onClick={() => setShowConfirmation((value) => !value)}
              >
                {showConfirmation ? (
                  <FiEyeOff size={18} />
                ) : (
                  <FiEye size={18} />
                )}
              </button>
            </span>
          </label>
          {error && (
            <p className="auth-error" role="alert">
              {error}
            </p>
          )}
          {notice && (
            <p className="auth-notice" role="status">
              {notice}
            </p>
          )}
          <button className="auth-submit" type="submit">
            Buat akun <FiArrowRight size={18} />
          </button>
        </form>

        <p className="auth-switch">
          Sudah punya akun? <Link to="/login">Masuk</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
