export default function BrandStory() {
  return (
    <section id="tentang" className="scroll-mt-4 bg-white px-5 py-24 lg:px-8">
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

          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#dce3d7] pt-8">
            {[
              ["50+", "Alat siap sewa"],
              ["100%", "Dicek tiap pakai"],
              ["Rp8rb", "Harga mulai/hari"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-3xl tracking-[-.04em] text-[#172018]">
                  {value}
                </p>
                <p className="mt-1 text-xs text-[#758070]">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}