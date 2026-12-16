import { FaCheck } from "react-icons/fa";
import { PACKAGES } from "../../data/homeData";
import { formatCurrency } from "../../utils/format";

export default function PackageSection({ onSelect }) {
  return (
    <section id="paket" className="scroll-mt-4 bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="section-kicker">Paket camping</p>
          <h2 className="mt-4 font-display text-5xl leading-[.96] tracking-[-.06em] text-[#172018] md:text-6xl">
            Satu paket,
            <br />
            <em className="text-[#5c7b50]">langsung berangkat.</em>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#697467]">
            Tidak perlu bingung memilih satu per satu. Pilih paket sesuai
            jumlah orang dan gaya perjalananmu.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`relative flex flex-col rounded-[1.5rem] p-7 transition hover:-translate-y-1 ${
                pkg.featured
                  ? "bg-[#172018] text-white shadow-2xl shadow-[#172018]/20"
                  : "border border-[#dce3d7] bg-[#f7f8f3] text-[#172018]"
              }`}
            >
              {pkg.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-[#bbd66b] px-3 py-1 text-xs font-semibold text-[#172018]">
                  Paling dipilih
                </span>
              )}

              <h3 className="font-display text-3xl tracking-[-.04em]">
                {pkg.name}
              </h3>
              <p
                className={`mt-2 text-sm leading-6 ${
                  pkg.featured ? "text-white/65" : "text-[#697467]"
                }`}
              >
                {pkg.desc}
              </p>

              <p className="mt-6">
                <span className="font-display text-4xl tracking-[-.04em]">
                  {formatCurrency(pkg.price)}
                </span>
                <span
                  className={`text-sm ${
                    pkg.featured ? "text-white/55" : "text-[#758070]"
                  }`}
                >
                  {" "}
                  / hari
                </span>
              </p>

              <ul className="mt-6 grid flex-1 gap-3 text-sm">
                {pkg.items.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                        pkg.featured
                          ? "bg-[#bbd66b] text-[#172018]"
                          : "bg-[#dce8bc] text-[#59764c]"
                      }`}
                    >
                      <FaCheck size={9} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelect(pkg)}
                className={`mt-8 rounded-xl px-6 py-3.5 text-sm font-semibold transition ${
                  pkg.featured
                    ? "bg-[#bbd66b] text-[#172018] hover:bg-white"
                    : "bg-[#172018] text-white hover:bg-[#45623b]"
                }`}
              >
                Sewa paket
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}