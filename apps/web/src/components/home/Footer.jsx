import { FaArrowRight } from "react-icons/fa";

export default function Footer({ onAdmin }) {
  return (
    <footer className="bg-[#172018] px-5 pb-8 pt-16 text-white lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src="/kulmitala-mark.svg"
                alt=""
                className="h-10 w-9 object-contain"
              />
              <span className="font-sans text-[1.25rem] font-light tracking-[.025em]">
                KULMITALA
              </span>
            </div>
            <p className="mt-6 max-w-xs text-sm leading-6 text-white/55">
              Memudahkan siapa pun untuk menemukan jalan keluar ruangnya
              sendiri.
            </p>
            {onAdmin && (
              <button
                onClick={onAdmin}
                className="mt-7 flex items-center gap-2 text-sm text-[#bbd66b] underline decoration-[#bbd66b]/40 underline-offset-4 transition hover:text-white"
              >
                Masuk ke dashboard admin <FaArrowRight size={12} />
              </button>
            )}
          </div>

          <div>
            <h3 className="text-sm font-medium">Jelajahi</h3>
            <div className="mt-5 grid gap-3 text-sm text-white/55">
              <a className="transition hover:text-white" href="/#alat">
                Semua alat
              </a>
              <a className="transition hover:text-white" href="/#paket">
                Paket camping
              </a>
              <a className="transition hover:text-white" href="/#cara">
                Cara sewa
              </a>
              <a className="transition hover:text-white" href="/#tentang">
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