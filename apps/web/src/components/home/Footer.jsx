import { FiArrowUpRight, FiInstagram } from "react-icons/fi";

export default function Footer({ onAdmin }) {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div>
            <a href="/#beranda" className="footer-brand" aria-label="KULMITALA beranda"><img src="/kulmitala-mark.svg" alt="" width="30" height="37" /><span>KULMITALA</span></a>
            <p>Perlengkapan siap, perjalanan dimulai. Teman sewa alat outdoor untuk cerita berikutnya.</p>
            {onAdmin && <button type="button" className="footer-admin" onClick={onAdmin}>Dashboard admin <FiArrowUpRight size={14} /></button>}
          </div>
          <div><h3>Jelajahi</h3><div className="footer-links"><a href="/#alat">Perlengkapan</a><a href="/#paket">Paket camping</a><a href="/#cara">Cara sewa</a><a href="/#tentang">Tentang kami</a></div></div>
          <div><h3>Bantuan</h3><div className="footer-links"><a href="mailto:halo@KULMITALA.id">halo@KULMITALA.id</a><a href="https://wa.me/6281234567890">WhatsApp kami</a><span>Senin–Sabtu, 09.00–18.00</span></div></div>
          <div><h3>Ambil perlengkapan di sini</h3><p>Desa Wanguk, Kec. Anjatan, Kab. Indramayu. RT 02/RW 01, Dusun Bunut Lor, Gg. Delima 1.</p></div>
        </div>
        <div className="footer-bottom"><span>© 2026 KULMITALA Outdoor. Teman perjalananmu.</span><div className="footer-socials"><a href="https://www.instagram.com/kulmitalaotd/" target="_blank" rel="noreferrer"><FiInstagram size={13} />Instagram</a><a href="https://www.tiktok.com/@kulmitalaotd" target="_blank" rel="noreferrer">TikTok <FiArrowUpRight size={13} /></a></div></div>
      </div>
    </footer>
  );
}
