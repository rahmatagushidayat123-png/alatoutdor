import { FiArrowUpRight, FiCheck, FiUsers } from "react-icons/fi";
import { GiBackpack, GiCampingTent } from "react-icons/gi";
import { PACKAGES } from "../../data/homeData";
import { formatCurrency } from "../../utils/format";

const PACKAGE_ICONS = { hemat: GiCampingTent, keluarga: FiUsers, pendaki: GiBackpack };

export default function PackageSection({ onSelect }) {
  return (
    <section id="paket" className="packages-section outdoor-section">
      <div className="page-container">
        <div className="section-heading-row"><div><p className="section-label">Lebih praktis, lebih siap</p><h2 className="outdoor-heading">Satu paket.<br />Banyak cerita.</h2></div><p className="section-description">Camping berdua, bersama keluarga, atau mengejar puncak. Ada paket yang pas, tanpa memilih alat satu per satu.</p></div>
        <div className="packages-grid">{PACKAGES.map((pkg) => {
          const Icon = PACKAGE_ICONS[pkg.id] || GiCampingTent;
          return <article key={pkg.id} className={`camp-package ${pkg.featured ? "camp-package--featured" : ""}`}>
            <div className="package-top"><span className="package-icon"><Icon size={29} /></span>{pkg.featured && <span className="package-recommendation">Pilihan keluarga</span>}</div>
            <h3>{pkg.name}</h3><p className="package-description">{pkg.desc}</p>
            <p className="package-price"><strong>{formatCurrency(pkg.price)}</strong><span> / hari</span></p>
            <ul>{pkg.items.map((item) => <li key={item}><FiCheck size={16} />{item}</li>)}</ul>
            <button type="button" className="package-button" onClick={() => onSelect(pkg)}>Pilih paket <FiArrowUpRight size={18} /></button>
          </article>;
        })}</div>
      </div>
    </section>
  );
}
