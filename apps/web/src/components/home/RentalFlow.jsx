import { FiCalendar, FiCheckCircle, FiMapPin, FiShoppingBag } from "react-icons/fi";

const STEPS = [
  { Icon: FiShoppingBag, title: "Pilih teman perjalanan", description: "Jelajahi perlengkapan atau pilih paket yang sesuai kebutuhanmu." },
  { Icon: FiCalendar, title: "Tentukan tanggalnya", description: "Atur tanggal berangkat dan lama sewa sesuai rencana perjalanan." },
  { Icon: FiCheckCircle, title: "Selesaikan pesanan", description: "Masuk ke akun, lengkapi data, lalu konfirmasi pesananmu." },
  { Icon: FiMapPin, title: "Ambil dan berangkat", description: "Ambil perlengkapan di lokasi kami. Petualanganmu siap dimulai." },
];

export default function RentalFlow() {
  return (
    <section id="cara" className="rental-flow-section outdoor-section">
      <div className="page-container">
        <div className="flow-heading"><p className="section-label">Cara sewa</p><h2 className="outdoor-heading">Rencana besar, langkah sederhana.</h2><p className="section-description">Urus perlengkapannya di sini. Sisakan energimu untuk perjalanan.</p></div>
        <ol className="rental-steps">{STEPS.map(({ Icon, title, description }, index) => <li key={title}><div className="rental-step-top"><span className="rental-step-icon"><Icon size={25} /></span><span className="rental-step-number">0{index + 1}</span></div><h3>{title}</h3><p>{description}</p></li>)}</ol>
      </div>
    </section>
  );
}
