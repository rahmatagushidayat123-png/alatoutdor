import { FiArrowUpRight, FiCheckCircle } from "react-icons/fi";

export default function BrandStory() {
  return (
    <section id="tentang" className="brand-story-section outdoor-section">
      <div className="page-container brand-story-grid">
        <div className="brand-story-visual"><img src="/images/camp-hero/campsite.jpg" alt="Suasana tenang di dalam tenda yang menghadap hutan" loading="lazy" width="900" height="900" /><div className="brand-story-sign"><img src="/kulmitala-mark.svg" alt="" width="32" height="38" /><span>Dari Indramayu,<br /><strong>untuk langkah berikutnya.</strong></span></div></div>
        <div className="brand-story-copy"><p className="section-label">Kenalan dengan KULMITALA</p><h2 className="outdoor-heading">Alam terbuka<br />untuk siapa saja.</h2><p>Perjalanan yang berkesan tidak harus dimulai dengan membeli semua perlengkapan. Kami hadir agar kamu bisa menikmati alam dengan alat yang tepat dan biaya yang lebih ringan.</p><p>Dari Wanguk, Indramayu, KULMITALA menemani rencana kecil dan petualangan besarmu. Kamu tentukan tujuannya, kami bantu siapkan bekalnya.</p><div className="brand-promises"><span><FiCheckCircle size={18} />Perlengkapan dicek sebelum disewa</span><span><FiCheckCircle size={18} />Harga jelas untuk setiap pilihan</span></div><a href="#alat" className="outdoor-button outdoor-button--green">Siapkan perjalananmu <FiArrowUpRight size={18} /></a></div>
      </div>
    </section>
  );
}
