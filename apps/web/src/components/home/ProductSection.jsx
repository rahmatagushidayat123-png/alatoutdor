import { useEffect, useMemo, useState } from "react";
import { FiCheckCircle, FiGrid, FiPackage } from "react-icons/fi";
import { GiBackpack, GiCampfire, GiCampingTent, GiFlashlight, GiSleepingBag } from "react-icons/gi";
import ProductCard from "./ProductCard";

const CATEGORY_ICONS = { "Semua alat": FiGrid, Tenda: GiCampingTent, "Carrier & Tas": GiBackpack, "Sleeping Bag": GiSleepingBag, "Alat Masak": GiCampfire, Penerangan: GiFlashlight, Aksesoris: FiPackage };

export default function ProductSection({ products = [], onAdd, searchInfo, externalCategory }) {
  const [activeCategory, setActiveCategory] = useState("Semua alat");

  useEffect(() => {
    setActiveCategory(externalCategory || "Semua alat");
  }, [externalCategory]);

  const categories = useMemo(() => ["Semua alat", ...new Set(products.map((product) => product.category).filter(Boolean))], [products]);
  const filtered = useMemo(() => activeCategory === "Semua alat" ? products : products.filter((product) => product.category === activeCategory), [activeCategory, products]);

  return (
    <section id="alat" className="equipment-section outdoor-section">
      <div className="page-container">
        <div className="section-heading-row">
          <div><p className="section-label">Perlengkapan pilihan</p><h2 className="outdoor-heading">Bawa yang perlu.<br />Nikmati perjalanannya.</h2></div>
          <p className="section-description">Tenda yang nyaman, carrier yang pas, sampai kopi hangat di pagi hari. Temukan perlengkapan untuk rencanamu.</p>
        </div>
        {searchInfo && <div className="search-result-notice" role="status"><FiCheckCircle size={18} /><span>Rencana sewa {searchInfo.duration} hari mulai {new Date(`${searchInfo.date}T00:00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "long" })}. Pilih perlengkapanmu di bawah.</span></div>}
        <div className="category-filters" aria-label="Kategori perlengkapan">{categories.map((category) => {
          const Icon = CATEGORY_ICONS[category] || FiPackage;
          return <button type="button" key={category} onClick={() => setActiveCategory(category)} aria-pressed={activeCategory === category} className={`category-filter ${activeCategory === category ? "category-filter--active" : ""}`}><Icon size={19} />{category}</button>;
        })}</div>
        <div className="product-results-caption"><span>{filtered.length} perlengkapan{activeCategory !== "Semua alat" ? ` dalam kategori ${activeCategory}` : " untuk perjalananmu"}</span><span>Harga sewa per hari</span></div>
        <div className="equipment-grid">{filtered.length ? filtered.map((product) => <ProductCard key={product.id} product={product} onAdd={onAdd} />) : <p className="equipment-empty">Belum ada perlengkapan di kategori ini. Coba pilih kategori lain.</p>}</div>
      </div>
    </section>
  );
}
