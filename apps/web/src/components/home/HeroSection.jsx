import { useState } from "react";
import { FaArrowRight, FaCalendarAlt, FaCheck, FaMoon } from "react-icons/fa";
import { HERO_PERKS } from "../../data/homeData";
import { toDateString } from "../../utils/format";

export default function HeroSection({ onSearch }) {
  const [todayString] = useState(() => toDateString());
  const [date, setDate] = useState(todayString);
  const [duration, setDuration] = useState("2");

  return (
    <section
      id="beranda"
      className="relative min-h-[760px] overflow-hidden bg-[#172018] text-white"
    >
      <div className="absolute inset-0 bg-[#243826]" />
      <div className="absolute -right-32 top-20 h-96 w-96 rounded-full bg-[#bbd66b]/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#f7f8f3] to-transparent" />

      <div className="relative mx-auto grid min-h-[760px] max-w-7xl items-center gap-12 px-5 pb-24 pt-32 lg:grid-cols-[1.08fr_.92fr] lg:gap-8 lg:px-8">
        <div className="relative z-10 max-w-3xl">
          <div className="mb-7 flex items-center gap-3 text-sm text-[#d3e5a1]">
            <span className="h-px w-10 bg-[#bbd66b]" />
            Sewa alat camping &amp; outdoor
          </div>

          <h1 className="max-w-3xl font-display text-[clamp(3.2rem,8vw,7rem)] leading-[.9] tracking-[-.07em]">
            Pergi lebih jauh.
            <br />
            <em className="text-[#bbd66b]">Bawa lebih sedikit.</em>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-7 text-white/75 md:text-lg">
            Tenda, carrier, sleeping bag, sampai alat masak. Semua terawat dan
            siap pakai. Pilih alatnya, atur tanggalnya, lalu berangkat.
          </p>

          {/* Form pencarian */}
          <div className="mt-10 grid max-w-2xl gap-2 rounded-[1.35rem] bg-white p-2 text-[#172018] shadow-2xl shadow-black/20 sm:grid-cols-[1.15fr_1fr_auto]">
            <label className="flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-[#f1f5e8]">
              <FaCalendarAlt size={18} className="text-[#59764c]" />
              <span className="flex flex-col gap-0.5">
                <span className="text-xs text-[#6c7569]">Mulai sewa</span>
                <input
                  aria-label="Tanggal mulai sewa"
                  type="date"
                  className="bg-transparent text-sm font-medium outline-none"
                  value={date}
                  min={todayString}
                  onChange={(e) => setDate(e.target.value)}
                />
              </span>
            </label>

            <label className="flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-[#f1f5e8]">
              <FaMoon size={18} className="text-[#59764c]" />
              <span className="flex flex-col gap-0.5">
                <span className="text-xs text-[#6c7569]">Lama sewa</span>
                <select
                  aria-label="Lama sewa"
                  className="bg-transparent text-sm font-medium outline-none"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  {[1, 2, 3, 5, 7].map((d) => (
                    <option key={d} value={d}>
                      {d} hari
                    </option>
                  ))}
                </select>
              </span>
            </label>

            <button
              className="flex items-center justify-center gap-2 rounded-xl bg-[#172018] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#45623b] hover:shadow-lg"
              onClick={() => onSearch({ duration, date })}
            >
              Lihat alat <FaArrowRight size={13} />
            </button>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/70">
            {HERO_PERKS.map((perk) => (
              <span key={perk} className="flex items-center gap-2">
                <FaCheck size={12} className="text-[#bbd66b]" /> {perk}
              </span>
            ))}
          </div>
        </div>

        {/* Visual */}
        <div
          aria-label="Perlengkapan camping KULMITALA"
          className="relative mx-auto h-[360px] w-full max-w-[520px] sm:h-[440px] lg:h-[560px]"
        >
          <div className="absolute right-3 top-2 flex h-[82%] w-[78%] items-center justify-center overflow-hidden rounded-t-[48%] rounded-b-[2rem] border border-white/20 bg-white shadow-2xl shadow-black/30 sm:right-8">
            <img
              src="/kulmitala-logo.svg"
              alt="Logo KULMITALA"
              className="h-full w-full object-contain p-5 sm:p-8"
            />
          </div>
          <div className="absolute right-0 top-[22%] flex h-16 w-16 items-center justify-center rounded-full bg-[#bbd66b] text-center text-[10px] font-semibold leading-tight text-[#172018] shadow-lg sm:right-1 sm:h-20 sm:w-20 sm:text-xs">
            JALAN
            <br />
            LEBIH
            <br />
            RINGAN
          </div>
          <div className="absolute bottom-6 left-0 rounded-2xl bg-white px-4 py-3 text-[#172018] shadow-xl sm:left-4">
            <p className="text-xs text-[#6c7569]">Sewa mulai dari</p>
            <p className="font-display text-2xl tracking-[-.03em]">Rp8.000</p>
            <p className="text-xs text-[#6c7569]">per hari</p>
          </div>
        </div>
      </div>
    </section>
  );
}