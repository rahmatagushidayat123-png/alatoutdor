import { useState } from "react";
import { FiArrowDown, FiArrowUpRight, FiCalendar, FiCheckCircle, FiClock, FiMapPin, FiSearch } from "react-icons/fi";
import { GiCampingTent } from "react-icons/gi";
import { HERO_PERKS } from "../../data/homeData";
import { toDateString } from "../../utils/format";

export default function HeroSection({ onSearch }) {
  const [todayString] = useState(() => toDateString());
  const [date, setDate] = useState(todayString);
  const [duration, setDuration] = useState("2");

  const search = (event) => {
    event.preventDefault();
    onSearch({ duration, date });
  };

  return (
    <section id="beranda" className="outdoor-hero">
      <div className="page-container hero-grid">
        <div className="hero-copy">
          <p className="hero-location"><FiMapPin size={15} /> Sewa alat outdoor di Indramayu</p>
          <h1>Pergi lebih jauh.<br />Bawa lebih sedikit.</h1>
          <p className="hero-description">
            Dari camping pertama sampai pendakian berikutnya. Sewa perlengkapan
            yang kamu butuhkan, kami siapkan untuk perjalananmu.
          </p>
          <div className="hero-actions">
            <a href="#alat" className="outdoor-button outdoor-button--gold">Jelajahi perlengkapan <FiArrowUpRight size={19} /></a>
            <a href="#paket" className="hero-package-link">Lihat paket camping <FiArrowUpRight size={17} /></a>
          </div>
          <div className="hero-perks">
            {HERO_PERKS.map((perk) => <span key={perk}><FiCheckCircle size={15} />{perk}</span>)}
          </div>
        </div>

        <figure className="hero-photo">
          <img src="/images/camp-hero/campsite.jpg" alt="Pemandangan hutan pinus dari dalam tenda camping saat pagi hari" fetchPriority="high" width="2200" height="1467" />
          <figcaption className="hero-photo-caption">
            <span className="photo-caption-icon"><GiCampingTent size={25} /></span>
            <span><strong>Ruang terbaik ada di luar.</strong><span>Siapkan cerita akhir pekanmu.</span></span>
          </figcaption>
          <span className="hero-photo-note"><FiMapPin size={13} /> Saatnya kembali ke alam</span>
        </figure>
      </div>

      <div className="page-container hero-search-container">
        <form className="rental-search" onSubmit={search}>
          <div className="rental-search-intro"><span>Ke mana pun tujuanmu,</span><strong>mulai rencanakan di sini.</strong></div>
          <label className="rental-search-field">
            <FiCalendar size={21} />
            <span><span>Tanggal mulai sewa</span><input aria-label="Tanggal mulai sewa" type="date" required value={date} min={todayString} onChange={(event) => setDate(event.target.value)} /></span>
          </label>
          <label className="rental-search-field">
            <FiClock size={21} />
            <span><span>Lama perjalanan</span><select aria-label="Lama sewa" value={duration} onChange={(event) => setDuration(event.target.value)}>{[1, 2, 3, 5, 7].map((days) => <option key={days} value={days}>{days} hari</option>)}</select></span>
          </label>
          <button type="submit" className="outdoor-button outdoor-button--green"><FiSearch size={18} /> Cari perlengkapan</button>
        </form>
        <a className="hero-discover" href="#alat">Temukan teman perjalananmu <FiArrowDown size={14} /></a>
      </div>
    </section>
  );
}
