import { useMemo, useState } from "react";
const formatCurrency = (value) => `Rp${value.toLocaleString("id-ID")}`;

const Icon = ({ name, size = 18, stroke = 1.8 }) => {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  const paths = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18" />
      </>
    ),
    bag: (
      <>
        <path d="M6 8h12l1 13H5L6 8Z" />
        <path d="M9 8a3 3 0 0 1 6 0" />
      </>
    ),
    menu: (
      <>
        <path d="M4 6h16M4 12h16M4 18h16" />
      </>
    ),
    close: (
      <>
        <path d="m6 6 12 12M18 6 6 18" />
      </>
    ),
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    spark: (
      <>
        <path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Z" />
        <path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" />
      </>
    ),
    chart: (
      <>
        <path d="M4 19V5M4 19h17" />
        <path d="m7 15 3-4 3 2 5-7" />
      </>
    ),
    boxes: (
      <>
        <path d="m3 7 9-4 9 4-9 4-9-4Z" />
        <path d="M3 7v10l9 4 9-4V7M12 11v10" />
      </>
    ),
    wallet: (
      <>
        <path d="M4 6h16v14H4z" />
        <path d="M4 6a2 2 0 0 1 2-2h12M16 13h4" />
        <circle cx="16" cy="13" r=".5" fill="currentColor" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    settings: (
      <>
        <path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z" />
        <path d="m19.4 15 .1.1a2 2 0 1 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 1 1-4 0v-.2A2 2 0 0 0 5.8 18l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A2 2 0 0 0 1.6 12.1v-.2a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4-1.4v-.3a2 2 0 1 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a2 2 0 0 0 .2 2.2Z" />
      </>
    ),
  };
  return <svg {...common}>{paths[name]}</svg>;
};

function Logo({ dark = false }) {
  return (
    <div
      className={`flex items-center gap-2.5 ${dark ? "text-white" : "text-[#172018]"}`}
    >
      <img
        src="/kulmitala-mark.svg"
        alt=""
        className="h-10 w-9 object-contain"
      />
      <span className="font-sans text-[1.25rem] font-light tracking-[.025em]">
        KULMITALA
      </span>
    </div>
  );
}

function Hero({ onSearch }) {
  const [todayString] = useState(() => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  });
  const [duration, setDuration] = useState("3");
  const [date, setDate] = useState(todayString);
  return (
    <section
      id="beranda"
      className="relative min-h-[720px] overflow-hidden bg-[#172018] text-white"
    >
      <div className="absolute inset-0 bg-[#243826]" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-[#f7f8f3] to-transparent" />
      <div className="relative mx-auto grid min-h-[720px] max-w-7xl items-center gap-12 px-5 pb-20 pt-20 lg:grid-cols-[1.08fr_.92fr] lg:gap-8 lg:px-8">
        <div className="relative z-10 max-w-3xl">
          <div className="mb-7 flex items-center gap-3 text-sm text-[#d3e5a1]">
            <span className="h-px w-10 bg-[#bbd66b]" /> Peralatan untuk pulang
            membawa cerita
          </div>
          <h1 className="max-w-3xl font-display text-[clamp(3.5rem,8vw,7.5rem)] leading-[.88] tracking-[-.07em]">
            Pergi lebih jauh.
            <br />
            <em className="text-[#bbd66b]">Bawa lebih sedikit.</em>
          </h1>
          <p className="mt-8 max-w-lg text-base leading-7 text-white/75 md:text-lg">
            Sewa perlengkapan outdoor yang terawat untuk perjalanan yang terasa
            ringan. Pilih alatnya, atur tanggalnya, lalu berangkat.
          </p>
          <div className="mt-10 grid max-w-2xl gap-2 rounded-[1.35rem] bg-white p-2 text-[#172018] shadow-2xl shadow-black/20 sm:grid-cols-[1.15fr_1fr_auto]">
            <label className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-[#f1f5e8]">
              <Icon name="calendar" size={20} />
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
            <label className="group flex items-center gap-3 rounded-2xl px-4 py-3 transition hover:bg-[#f1f5e8]">
              <Icon name="spark" size={20} />
              <span className="flex flex-col gap-0.5">
                <span className="text-xs text-[#6c7569]">Lama perjalanan</span>
                <select
                  aria-label="Lama perjalanan"
                  className="bg-transparent text-sm font-medium outline-none"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                >
                  <option value="1">1 hari</option>
                  <option value="2">2 hari</option>
                  <option value="3">3 hari</option>
                  <option value="5">5 hari</option>
                  <option value="7">7 hari</option>
                </select>
              </span>
            </label>
            <button
              className="flex items-center justify-center gap-2 rounded-xl bg-[#172018] px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-[#45623b] hover:shadow-lg"
              onClick={() => onSearch({ duration, date })}
            >
              Lihat perlengkapan <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/70">
            <span className="flex items-center gap-2">
              <Icon name="check" size={16} /> Dicek sebelum berangkat
            </span>
            <span className="flex items-center gap-2">
              <Icon name="check" size={16} /> Harga transparan
            </span>
            <span className="flex items-center gap-2">
              <Icon name="check" size={16} /> Bisa ambil di lokasi
            </span>
          </div>
        </div>
        <div
          aria-label="Pilihan perlengkapan untuk petualangan"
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
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product, onAdd }) {
  const available = Number(product.stock) > 0;
  return (
    <article className="group overflow-hidden rounded-[1.4rem] bg-white shadow-[0_5px_25px_rgba(27,42,26,.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(27,42,26,.14)]">
      <div className="relative aspect-[1.12] overflow-hidden bg-[#e7ecdf]">
        <img
          src={product.image || "/products/tent.png"}
          alt={product.name}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = "/products/tent.png";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#354334] backdrop-blur">
          {product.tag}
        </span>
        <button
          aria-label={`Order ${product.name}`}
          onClick={() => onAdd(product)}
          disabled={!available}
          className="absolute bottom-4 right-4 flex h-11 w-11 translate-y-2 items-center justify-center rounded-full bg-[#bbd66b] text-[#172018] opacity-0 shadow-lg transition duration-300 hover:bg-white group-hover:translate-y-0 group-hover:opacity-100 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
        >
          <Icon name="bag" size={18} />
        </button>
      </div>
      <div className="p-5">
        <div className="mb-2 flex items-center justify-between text-xs text-[#758070]">
          <span>{product.category}</span>
          <span>{product.stock} tersedia</span>
        </div>
        <h3 className="font-display text-2xl tracking-[-.03em] text-[#172018]">
          {product.name}
        </h3>
        <div className="mt-4 flex items-end justify-between">
          <p className="text-sm text-[#687365]">
            mulai dari{" "}
            <strong className="text-base font-semibold text-[#172018]">
              {formatCurrency(product.price)}
            </strong>{" "}
            <span>/ hari</span>
          </p>
          <button
            className="text-sm font-semibold text-[#59764c] underline decoration-[#bbd66b] decoration-2 underline-offset-4 transition hover:text-[#172018] disabled:cursor-not-allowed disabled:text-[#9aa195]"
            onClick={() => onAdd(product)}
            disabled={!available}
          >
            {available ? "Order" : "Stok habis"}
          </button>
        </div>
      </div>
    </article>
  );
}

function ProductSection({ onAdd, searchInfo, products = [] }) {
  const [activeCategory, setActiveCategory] = useState("Semua alat");
  const categories = useMemo(() => ["Semua alat", ...new Set(products.map((product) => product.category).filter(Boolean))], [products]);
  const filteredProducts = useMemo(
    () =>
      activeCategory === "Semua alat"
        ? products
        : products.filter((product) => product.category === activeCategory),
    [activeCategory, products],
  );
  return (
    <section id="alat" className="bg-[#f7f8f3] px-5 py-24 lg:px-8">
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
            <Icon name="check" size={17} /> Menampilkan perlengkapan untuk
            perjalanan {searchInfo.duration} hari mulai{" "}
            {new Date(`${searchInfo.date}T00:00:00`).toLocaleDateString(
              "id-ID",
              { day: "numeric", month: "long" },
            )}
            .
          </div>
        )}
        <div className="mt-10 flex flex-wrap gap-2 border-b border-[#dce3d7] pb-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-4 py-2 text-sm transition ${activeCategory === category ? "bg-[#172018] text-white" : "text-[#61705e] hover:bg-[#e8efdf] hover:text-[#172018]"}`}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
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

function RentalFlow() {
  const renterSteps = [
    "Daftar akun",
    "Login",
    "Pilih alat dan buat pesanan",
    "Lihat pesanan",
  ];
  const adminSteps = [
    "Mengelola produk dan stok",
    "Mengatur harga sewa",
    "Memeriksa pembayaran",
    "Mencatat pengembalian alat",
  ];
  return (
    <section id="cara" className="bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <p className="section-kicker">Alur layanan</p>
          <h2 className="mt-4 font-display text-5xl leading-[.96] tracking-[-.06em] text-[#172018] md:text-6xl">
            Sewa alat dengan
            <br />
            <em className="text-[#5c7b50]">alur yang jelas.</em>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#697467]">
            Penyewa dapat membuat pesanan, sementara admin mengelola produk,
            stok, harga, pembayaran, dan pengembalian alat.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <FlowColumn
            title="Penyewa"
            subtitle="Mulai perjalananmu"
            steps={renterSteps}
            accent="light"
          />
          <FlowColumn
            title="Admin"
            subtitle="Kelola operasional"
            steps={adminSteps}
            accent="dark"
          />
        </div>
      </div>
    </section>
  );
}

function FlowColumn({ title, subtitle, steps, accent }) {
  return (
    <div
      className={`rounded-[1.5rem] p-6 md:p-8 ${accent === "dark" ? "bg-[#172018] text-white" : "border border-[#dce3d7] bg-[#f7f8f3] text-[#172018]"}`}
    >
      <div className="flex items-end justify-between gap-4 border-b border-current/10 pb-5">
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-[.12em] ${accent === "dark" ? "text-[#bbd66b]" : "text-[#59764c]"}`}
          >
            {title}
          </p>
          <h3 className="mt-2 font-display text-3xl tracking-[-.04em]">
            {subtitle}
          </h3>
        </div>
        <span
          className={`font-display text-5xl ${accent === "dark" ? "text-white/15" : "text-[#dce8bc]"}`}
        >
          {String(steps.length).padStart(2, "0")}
        </span>
      </div>
      <ol className="mt-6 grid gap-3">
        {steps.map((step, index) => (
          <li
            key={step}
            className={`group flex items-start gap-4 rounded-xl p-3 transition ${accent === "dark" ? "hover:bg-white/10" : "hover:bg-white"}`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold ${accent === "dark" ? "bg-[#bbd66b] text-[#172018]" : "bg-[#dce8bc] text-[#59764c]"}`}
            >
              {index + 1}
            </span>
            <span
              className={`pt-1 text-sm leading-5 ${accent === "dark" ? "text-white/75" : "text-[#596656]"}`}
            >
              {step}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function BrandStory() {
  return (
    <section id="tentang" className="bg-white px-5 py-24 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <div className="relative mx-auto w-full max-w-md lg:mx-0">
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-full bg-[#dce8bc]" />
          <img
            className="relative h-[430px] w-full rounded-[2rem] object-cover"
            src="https://upload.wikimedia.org/wikipedia/commons/8/8e/Bromo-Semeru-Batok-Widodaren.jpg"
            alt="Gunung Bromo, Batok, dan Semeru di Kaldera Tengger, Indonesia"
          />
        </div>
        <div>
          <p className="section-kicker">Kenapa KULMITALA</p>
          <h2 className="mt-4 max-w-lg font-display text-5xl leading-[.95] tracking-[-.06em] text-[#172018] md:text-6xl">
            Jangan biarkan
            <br />
            <em className="text-[#5c7b50]">alat yang mahal</em>
            <br />
            menghalangi langkah.
          </h2>
          <p className="mt-8 max-w-lg text-base leading-7 text-[#657062]">
            Temukan perlengkapan outdoor untuk kebutuhan perjalananmu. Pilih
            alat yang tersedia dan atur rencana sewa sesuai tanggal perjalanan.
          </p>
        </div>
      </div>
    </section>
  );
}

function Footer({ onAdmin }) {
  return (
    <footer className="bg-[#172018] px-5 pb-8 pt-16 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo dark />
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/55">
              Memudahkan siapa pun untuk menemukan jalan keluar ruangnya
              sendiri.
            </p>
            <button
              onClick={onAdmin}
              className="mt-7 flex items-center gap-2 text-sm text-[#bbd66b] underline decoration-[#bbd66b]/40 underline-offset-4 transition hover:text-white"
            >
              Masuk ke dashboard admin <Icon name="arrow" size={15} />
            </button>
          </div>
          <div>
            <h3 className="text-sm font-medium">Jelajahi</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/55">
              <a className="transition hover:text-white" href="#alat">
                Semua alat
              </a>
              <a className="transition hover:text-white" href="#cara">
                Cara sewa
              </a>
              <a className="transition hover:text-white" href="#tentang">
                Tentang kami
              </a>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium">Bantuan</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/55">
              <a
                className="transition hover:text-white"
                href="mailto:halo@KULMITALA.id"
              >
                halo@KULMITALA.id
              </a>
              <a
                className="transition hover:text-white"
                href="https://wa.me/6281234567890"
              >
                WhatsApp kami
              </a>
              <span>Senin–Sabtu, 09.00–18.00</span>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-medium">Temui kami</h3>
            <p className="mt-5 text-sm leading-6 text-white/55">
              Desa. Wanguk, kec. Anjatan, kab. Indramayu, rt. 02, rw. 01,
              dusun.bunut lor, gg. Delima 1
            </p>
          </div>
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row">
          <span>
            © 2026 KULMITALA Outdoor. Dibuat untuk perjalanan yang berarti.
          </span>
          <span className="flex gap-4">
            <a
              className="transition hover:text-white"
              href="https://www.instagram.com/kulmitalaotd/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram @kulmitalaotd
            </a>
            <a
              className="transition hover:text-white"
              href="https://www.tiktok.com/@kulmitalaotd"
              target="_blank"
              rel="noreferrer"
            >
              TikTok @kulmitalaotd
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default function HomePage({
  products,
  onAdmin,
  onAdd,
  searchInfo,
  onSearch,
}) {
  return (
    <>
      <Hero onSearch={onSearch} />
      <ProductSection products={products} onAdd={onAdd} searchInfo={searchInfo} />
      <RentalFlow />
      <BrandStory />
      <Footer onAdmin={onAdmin} />
    </>
  );
}
