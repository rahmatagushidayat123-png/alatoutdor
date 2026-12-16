import { useEffect, useMemo, useState } from "react";
import { FaCheck } from "react-icons/fa";
import ProductCard from "./ProductCard";

export default function ProductSection({
  products = [],
  onAdd,
  searchInfo,
  externalCategory,
}) {
  const [activeCategory, setActiveCategory] = useState("Semua alat");

  // Sinkron dengan kategori yang dipilih dari dropdown navbar
  useEffect(() => {
    if (externalCategory) setActiveCategory(externalCategory);
  }, [externalCategory]);

  const categories = useMemo(
    () => [
      "Semua alat",
      ...new Set(products.map((p) => p.category).filter(Boolean)),
    ],
    [products],
  );

  const filtered = useMemo(
    () =>
      activeCategory === "Semua alat"
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory, products],
  );

  return (
    <section id="alat" className="scroll-mt-4 bg-[#f7f8f3] px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="section-kicker">Koleksi KULMITALA</p>
            <h2 className="mt-4 max-w-xl font-display text-5xl leading-[.96] tracking-[-.06em] text-[#172018] md:text-6xl">
              Alat yang siap
              <br />
              <em className="text-[#5c7b50]">menemani jalan.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[#697467]">
            Kami memilih perlengkapan yang nyaman dipakai, mudah dirawat, dan
            bisa diandalkan saat cuaca berubah.
          </p>
        </div>

        {searchInfo && (
          <div className="mt-8 flex items-center gap-2 rounded-xl border border-[#d8e2cb] bg-[#edf3e5] px-4 py-3 text-sm text-[#3e5838]">
            <FaCheck size={12} />
            Menampilkan alat untuk sewa {searchInfo.duration} hari mulai{" "}
            {new Date(`${searchInfo.date}T00:00:00`).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
            })}
            .
          </div>
        )}

        <div className="mt-10 flex flex-wrap gap-2 border-b border-[#dce3d7] pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm transition ${
                activeCategory === category
                  ? "bg-[#172018] text-white"
                  : "text-[#61705e] hover:bg-[#e8efdf] hover:text-[#172018]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.length > 0 ? (
            filtered.map((product) => (
              <ProductCard key={product.id} product={product} onAdd={onAdd} />
            ))
          ) : (
            <p className="col-span-full rounded-[1.4rem] border border-dashed border-[#cbd5c2] bg-white px-6 py-12 text-center text-sm text-[#697467]">
              Belum ada perlengkapan untuk ditampilkan.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}