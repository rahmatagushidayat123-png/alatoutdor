import { ADMIN_STEPS, RENTER_STEPS } from "../../data/homeData";

function FlowColumn({ title, subtitle, steps, dark = false }) {
  return (
    <div
      className={`rounded-[1.5rem] p-6 md:p-8 ${
        dark
          ? "bg-[#172018] text-white"
          : "border border-[#dce3d7] bg-white text-[#172018]"
      }`}
    >
      <div className="flex items-end justify-between gap-4 border-b border-current/10 pb-5">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[.12em] ${
              dark ? "text-[#bbd66b]" : "text-[#59764c]"
            }`}
          >
            {title}
          </p>
          <h3 className="mt-2 font-display text-3xl tracking-[-.04em]">
            {subtitle}
          </h3>
        </div>
        <span
          className={`font-display text-5xl ${
            dark ? "text-white/15" : "text-[#dce8bc]"
          }`}
        >
          {String(steps.length).padStart(2, "0")}
        </span>
      </div>

      <ol className="mt-6 grid gap-3">
        {steps.map((step, index) => (
          <li
            key={step}
            className={`flex items-start gap-4 rounded-xl p-3 transition ${
              dark ? "hover:bg-white/10" : "hover:bg-[#f7f8f3]"
            }`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                dark
                  ? "bg-[#bbd66b] text-[#172018]"
                  : "bg-[#dce8bc] text-[#59764c]"
              }`}
            >
              {index + 1}
            </span>
            <span
              className={`pt-1 text-sm leading-5 ${
                dark ? "text-white/75" : "text-[#596656]"
              }`}
            >
              {step}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function RentalFlow() {
  return (
    <section id="cara" className="scroll-mt-4 bg-[#f7f8f3] px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="section-kicker">Alur layanan</p>
          <h2 className="mt-4 font-display text-5xl leading-[.96] tracking-[-.06em] text-[#172018] md:text-6xl">
            Sewa alat dengan
            <br />
            <em className="text-[#5c7b50]">alur yang jelas.</em>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#697467]">
            Penyewa membuat pesanan, sementara admin mengelola produk, stok,
            harga, pembayaran, dan pengembalian alat.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FlowColumn
            title="Penyewa"
            subtitle="Mulai perjalananmu"
            steps={RENTER_STEPS}
          />
          <FlowColumn
            title="Admin"
            subtitle="Kelola operasional"
            steps={ADMIN_STEPS}
            dark
          />
        </div>
      </div>
    </section>
  );
}