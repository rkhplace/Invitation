import Image from "next/image";
import Nav from "@/components/landing/Nav";
import ScrollProgress from "@/components/landing/ScrollProgress";
import Marquee from "@/components/landing/Marquee";
import HorizontalShowcase from "@/components/landing/HorizontalShowcase";
import Faq from "@/components/landing/Faq";
import Counter from "@/components/landing/Counter";
import FloatingWa, { WA_NUMBER } from "@/components/landing/FloatingWa";
import MobileCta from "@/components/landing/MobileCta";
import Reveal from "@/components/motion/Reveal";
import Parallax from "@/components/motion/Parallax";
import LineReveal from "@/components/motion/LineReveal";
import { unsplash } from "@/lib/invitations";

const PILLARS = [
  {
    n: "01",
    h: "Dirancang, bukan digandakan",
    p: "Palet warna, jenis huruf, dan tata letak disesuaikan dengan tema acara kalian. Tidak ada dua undangan Aksara yang kembar.",
  },
  {
    n: "02",
    h: "Tamu tidak perlu berpikir",
    p: "Nama tamu muncul otomatis, konfirmasi kehadiran satu ketukan, tombol rute langsung membuka Google Maps.",
  },
  {
    n: "03",
    h: "Tayang lama, revisi tenang",
    p: "Tautan tetap hidup setelah hari H sebagai kenang-kenangan. Salah nama atau ganti jam? Kami perbaiki hari itu juga.",
  },
];

const FEATURES = [
  { h: "Nama tamu otomatis", p: "Satu tautan per tamu. Nama mereka muncul di sampul undangan, terasa personal.", d: "M4 5h16v14H4z M4 8l8 5 8-5" },
  { h: "RSVP real-time", p: "Konfirmasi hadir dan jumlah orang masuk langsung ke dasbor. Tak perlu rekap manual.", d: "M20 6L9 17l-5-5" },
  { h: "Amplop digital", p: "Nomor rekening, e-wallet, dan QRIS dengan tombol salin sekali ketuk.", d: "M2 6h20v13H2z M2 10h20 M7 15h4" },
  { h: "Galeri & video", p: "Foto prewedding dalam tata letak rapi, plus sematan video YouTube atau Instagram.", d: "M3 4h18v16H3z M3 17l5-4 4 3 3-2 6 5" },
  { h: "Hitung mundur", p: "Penanda hari, jam, menit menuju akad — hidup dan berdetak di halaman.", d: "M12 3a9 9 0 100 18 9 9 0 000-18z M12 7v5l3 2" },
  { h: "Peta & rute", p: "Sematan Google Maps dan tombol navigasi yang langsung membuka aplikasi tamu.", d: "M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z M12 7.5a2.5 2.5 0 100 5 2.5 2.5 0 000-5z" },
  { h: "Buku tamu", p: "Ucapan dan doa dari tamu tampil langsung di halaman, bisa dimoderasi.", d: "M21 15a2 2 0 01-2 2H8l-4 4V5a2 2 0 012-2h13a2 2 0 012 2z" },
  { h: "QR check-in", p: "Setiap tamu punya QR unik. Pindai di pintu masuk, kehadiran tercatat otomatis.", d: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h3v3h-3z M19 19h2v2h-2z" },
];

const STEPS = [
  { n: "01", h: "Pilih & kirim data", p: "Tentukan tema, lalu isi formulir: nama pengantin, orang tua, susunan acara, lokasi, dan foto. Sekitar 15 menit." },
  { n: "02", h: "Kami rancang", p: "Tim kami menyusun, menyunting foto, dan menyelaraskan warna. Draf pertama kalian terima maksimal 2×24 jam." },
  { n: "03", h: "Sebar & pantau", p: "Tautan siap dibagikan lewat WhatsApp lengkap dengan nama tiap tamu. Pantau RSVP dari dasbor kapan saja." },
];

type PlanItem = [string, boolean];

const PLANS: { name: string; sub: string; price: string; hot: boolean; items: PlanItem[] }[] = [
  {
    name: "Silver",
    sub: "Untuk acara intim & sederhana",
    price: "149",
    hot: false,
    items: [
      ["1 tema pilihan", true],
      ["Nama tamu otomatis", true],
      ["RSVP & hitung mundur", true],
      ["Galeri hingga 10 foto", true],
      ["Peta lokasi", true],
      ["Amplop digital", false],
      ["Buku tamu", false],
      ["Aktif 6 bulan", true],
    ],
  },
  {
    name: "Gold",
    sub: "Pilihan 7 dari 10 pasangan",
    price: "299",
    hot: true,
    items: [
      ["Semua fitur Silver", true],
      ["Amplop digital + QRIS", true],
      ["Galeri 30 foto & 1 video", true],
      ["Buku tamu & ucapan", true],
      ["Musik latar pilihan", true],
      ["Love story & prewedding", true],
      ["Revisi 3×", true],
      ["Aktif 12 bulan", true],
    ],
  },
  {
    name: "Platinum",
    sub: "Rancangan penuh dari nol",
    price: "749",
    hot: false,
    items: [
      ["Semua fitur Gold", true],
      ["Desain kustom penuh", true],
      ["Ilustrasi & denah lokasi", true],
      ["QR check-in + dasbor tamu", true],
      ["Sematan live streaming", true],
      ["Domain sendiri", true],
      ["Revisi tanpa batas", true],
      ["Aktif selamanya · prioritas 24 jam", true],
    ],
  },
];

const QUOTES = [
  {
    text: "Tamu banyak yang japri cuma buat bilang undangannya bagus. Padahal kami cuma kirim satu tautan.",
    who: "Nadia & Rifqi",
    meta: "Bandung · Gold",
    img: "photo-1603651308320-8006d20255c3",
  },
  {
    text: "RSVP-nya menyelamatkan kami. Katering jadi pas, tidak ada kursi kosong di resepsi.",
    who: "Ayu & Bagas",
    meta: "Yogyakarta · Platinum",
    img: "photo-1650377509454-1bbd8392e122",
  },
  {
    text: "Revisi jam akad H-2 malam, dibalas 20 menit dan langsung beres. Itu yang bikin tenang.",
    who: "Sarah & Dimas",
    meta: "Surabaya · Gold",
    img: "photo-1667353931393-7cf46f3d0649",
  },
];

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Nav />

      {/* ================= HERO ================= */}
      <section className="relative flex min-h-svh items-end overflow-hidden pb-[clamp(48px,7vw,86px)] text-white">
        <Parallax speed={0.22} className="absolute inset-x-0 -inset-y-[12%] z-0">
          <Image
            src={unsplash("photo-1541700513212-79f419c0221d", 2000)}
            alt="Pasangan pengantin di pelaminan taman"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_38%]"
          />
        </Parallax>
        <div className="absolute inset-0 z-1 bg-[linear-gradient(to_top,rgba(12,10,9,.86)_0%,rgba(12,10,9,.38)_42%,rgba(12,10,9,.32)_70%,rgba(12,10,9,.55)_100%)]" />

        <div className="wrap-wide relative z-2 w-full">
          <Reveal>
            <p className="eyebrow text-gold-2">Undangan Pernikahan Digital · Indonesia</p>
          </Reveal>

          <LineReveal
            immediate
            delay={0.25}
            className="display-1 mb-6 [text-shadow:0_2px_40px_rgba(0,0,0,.3)]"
            lines={[
              "Undangan yang",
              <em key="e" className="italic text-gold-2">
                layak dikenang.
              </em>,
            ]}
          />

          <div className="flex flex-wrap items-end justify-between gap-10">
            <Reveal delay={0.5}>
              <p className="max-w-[44ch] text-white/80">
                Bukan template pasaran. Setiap undangan kami rancang ulang mengikuti warna,
                tipografi, dan cerita kalian — siap dibagikan dalam 48 jam.
              </p>
            </Reveal>
            <Reveal delay={0.6} className="flex flex-wrap gap-3">
              <a href="#template" className="btn">
                Lihat Template <span aria-hidden>→</span>
              </a>
              <a href="#harga" className="btn btn-outline-light">
                Mulai Rp 149rb
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ================= KISAH ================= */}
      <section id="kisah" className="sec-pad">
        <div className="wrap grid items-center gap-[clamp(40px,7vw,110px)] md:grid-cols-2">
          <Reveal className="relative">
            <div className="relative aspect-4/5 overflow-hidden">
              <Parallax speed={0.12} className="absolute inset-x-0 -inset-y-[8%]">
                <Image
                  src={unsplash("photo-1673073180049-9ef7846f28dd", 1200)}
                  alt="Tangan pengantin berhias henna"
                  fill
                  sizes="(max-width: 768px) 100vw, 45vw"
                  className="object-cover"
                />
              </Parallax>
            </div>
            <div className="absolute bottom-6 right-3 max-w-[200px] bg-cream p-6 shadow-[0_24px_60px_rgba(20,17,15,.14)]">
              <Counter to={1240} className="block font-serif text-[2.6rem] leading-none text-gold" />
              <small className="text-[0.68rem] uppercase tracking-[0.16em] text-ink-3">
                Pasangan sejak 2022
              </small>
            </div>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="eyebrow">Kenapa Aksara</p>
            <h2 className="display-2">
              Sebuah undangan adalah <em className="italic text-gold">kesan pertama</em> pesta kalian.
            </h2>
            <p className="lead mt-6">
              Tamu membuka tautan itu jauh sebelum mereka melihat dekorasi, mencicipi hidangan,
              atau mendengar musiknya. Di sanalah acara kalian benar-benar dimulai.
            </p>
            <p className="mt-4 text-ink-3">
              Kami memperlakukan halaman kecil itu seperti karya cetak: dipilih hurufnya,
              ditakar jaraknya, ditimbang warnanya. Hasilnya terasa mahal — tanpa harus mahal.
            </p>
            <a href="#template" className="tlink mt-4">
              Jelajahi koleksi <span aria-hidden>→</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= PILLARS ================= */}
      <div className="grid gap-px border-y border-line-soft bg-line-soft md:grid-cols-3">
        {PILLARS.map((p, i) => (
          <Reveal
            key={p.n}
            delay={i * 0.12}
            className="bg-cream p-[clamp(30px,3.6vw,54px)] transition-colors duration-500 hover:bg-sand"
          >
            <span className="mb-6 block font-serif text-[0.9rem] tracking-[0.2em] text-gold">{p.n}</span>
            <h3 className="display-3 mb-3">{p.h}</h3>
            <p className="text-[0.95rem] text-ink-3">{p.p}</p>
          </Reveal>
        ))}
      </div>

      {/* ================= TEMPLATE (pinned horizontal) ================= */}
      <HorizontalShowcase />

      {/* ================= FITUR ================= */}
      <section id="fitur" className="sec-pad bg-ink text-cream">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="eyebrow eyebrow-center text-gold-2">Yang Kalian Dapatkan</p>
            <h2 className="display-2">Lengkap sejak hari pertama.</h2>
            <p className="lead mx-auto mt-5 text-cream/70">
              Semua yang biasanya jadi biaya tambahan di tempat lain, sudah menyatu di dalam
              undangan kalian.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-px bg-white/10 sm:grid-cols-2 xl:grid-cols-4">
            {FEATURES.map((f, i) => (
              <Reveal
                key={f.h}
                delay={(i % 4) * 0.07}
                className="bg-ink p-[clamp(26px,2.6vw,38px)] transition-colors duration-500 hover:bg-[#1D1916]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="mb-6 h-6.5 w-6.5 fill-none stroke-gold-2"
                  strokeWidth={1.1}
                  aria-hidden
                >
                  <path d={f.d} />
                </svg>
                <h4 className="mb-2 font-serif text-[1.32rem]">{f.h}</h4>
                <p className="text-[0.88rem] leading-relaxed text-cream/55">{f.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROSES ================= */}
      <section className="sec-pad">
        <div className="wrap">
          <Reveal className="max-w-[46ch]">
            <p className="eyebrow">Cara Kerja</p>
            <h2 className="display-2">
              Tiga langkah, <em className="italic text-gold">dua hari</em>.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-[clamp(28px,3.5vw,60px)] md:grid-cols-3">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12} className="relative border-t border-line pt-10">
                <b className="absolute -top-3.5 left-0 bg-cream pr-4 font-serif text-[1.6rem] font-normal text-gold">
                  {s.n}
                </b>
                <h4 className="mb-2 font-serif text-2xl">{s.h}</h4>
                <p className="text-[0.94rem] text-ink-3">{s.p}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= HARGA ================= */}
      <section id="harga" className="sec-pad bg-sand">
        <div className="wrap">
          <Reveal className="text-center">
            <p className="eyebrow eyebrow-center">Paket</p>
            <h2 className="display-2">Harga jujur, tanpa biaya kejutan.</h2>
            <p className="lead mx-auto mt-5">
              Bayar satu kali. Termasuk hosting, revisi, dan pendampingan sampai hari&nbsp;H.
            </p>
          </Reveal>

          <div className="mt-14 grid items-start gap-4 lg:grid-cols-3">
            {PLANS.map((plan, i) => (
              <Reveal
                key={plan.name}
                delay={i * 0.11}
                className={`relative flex flex-col gap-5 border p-[clamp(28px,2.8vw,44px)] transition-[transform,box-shadow] duration-500 hover:-translate-y-2 hover:shadow-[0_30px_70px_rgba(20,17,15,.1)] ${
                  plan.hot
                    ? "border-ink bg-ink text-cream"
                    : "border-line-soft bg-white hover:border-sand-2"
                }`}
              >
                {plan.hot && (
                  <span className="absolute -top-px right-6 bg-gold px-3.5 py-1.5 text-[0.6rem] uppercase tracking-[0.2em] text-white">
                    Paling dipilih
                  </span>
                )}
                <h3 className="display-3">{plan.name}</h3>
                <p className={`-mt-4 text-[0.82rem] ${plan.hot ? "text-cream/60" : "text-ink-3"}`}>
                  {plan.sub}
                </p>
                <div className="flex items-baseline gap-1.5 font-serif text-[clamp(2.3rem,3.4vw,3rem)] leading-none">
                  <sup className="font-sans text-[0.9rem] tracking-[0.1em] opacity-60">Rp</sup>
                  {plan.price}
                  <small
                    className={`font-sans text-[0.72rem] uppercase tracking-[0.14em] ${plan.hot ? "text-cream/60" : "text-ink-3"}`}
                  >
                    ribu
                  </small>
                </div>
                <ul className={`grid flex-1 gap-3 text-[0.9rem] ${plan.hot ? "text-cream/70" : "text-ink-2"}`}>
                  {plan.items.map(([label, on]) => (
                    <li
                      key={label}
                      className={`flex items-start gap-2.5 leading-snug ${on ? "" : "opacity-40"}`}
                    >
                      <span className={`mt-0.5 flex-none text-[0.78rem] ${on ? "text-gold" : ""}`}>
                        {on ? "✓" : "—"}
                      </span>
                      {label}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(`Halo Aksara, saya tertarik paket ${plan.name}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn w-full ${plan.hot ? "btn-light" : "btn-ghost"}`}
                >
                  Pilih {plan.name}
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-9 text-center text-[0.82rem] text-ink-3">
            Vendor pernikahan &amp; wedding organizer — tersedia harga khusus mulai 10 undangan.{" "}
            <a href="#kontak" className="tlink ml-1 border-0 p-0">
              Ajukan kerja sama →
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= TESTIMONI ================= */}
      <section className="sec-pad">
        <div className="wrap">
          <Reveal className="max-w-[44ch]">
            <p className="eyebrow">Kata Mereka</p>
            <h2 className="display-2">
              Dipakai di <em className="italic text-gold">1.240</em> hari bahagia.
            </h2>
          </Reveal>

          <div className="mt-14 grid gap-[clamp(18px,2vw,30px)] md:grid-cols-3">
            {QUOTES.map((q, i) => (
              <Reveal
                key={q.who}
                delay={i * 0.11}
                className="flex flex-col gap-5 bg-sand p-[clamp(26px,2.6vw,40px)]"
              >
                <div className="text-[0.8rem] tracking-[0.25em] text-gold">★★★★★</div>
                <p className="flex-1 font-serif text-[1.3rem] leading-snug">“{q.text}”</p>
                <div className="flex items-center gap-3.5">
                  <Image
                    src={unsplash(q.img, 200)}
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11 rounded-full object-cover"
                  />
                  <span>
                    <b className="block text-[0.86rem] font-normal">{q.who}</b>
                    <small className="text-[0.72rem] tracking-[0.08em] text-ink-3">{q.meta}</small>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section id="faq" className="sec-pad pt-0">
        <div className="wrap max-w-[900px]">
          <Reveal>
            <p className="eyebrow">Pertanyaan Umum</p>
            <h2 className="display-2">Hal yang sering ditanyakan.</h2>
          </Reveal>
          <Faq />
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        id="kontak"
        className="relative overflow-hidden py-[clamp(96px,13vw,190px)] text-center text-white"
      >
        <Parallax speed={0.18} className="absolute inset-x-0 -inset-y-[14%] z-0">
          <Image
            src={unsplash("photo-1723832348105-2e69f948135a", 2000)}
            alt="Dekorasi resepsi dengan lampu gantung"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </Parallax>
        <div className="absolute inset-0 z-1 bg-[rgba(12,10,9,.62)]" />

        <div className="wrap relative z-2">
          <Reveal>
            <p className="eyebrow eyebrow-center text-gold-2">Mulai Sekarang</p>
          </Reveal>
          <LineReveal
            className="display-2 mb-6"
            lines={[
              "Tanggalnya sudah pasti.",
              <em key="e" className="italic text-gold-2">
                Undangannya?
              </em>,
            ]}
          />
          <Reveal delay={0.16}>
            <p className="mx-auto max-w-[52ch] text-white/80">
              Ceritakan tema dan tanggal acara kalian. Kami balas dengan contoh rancangan —
              gratis, tanpa perlu bayar dulu.
            </p>
          </Reveal>
          <Reveal delay={0.24} className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Halo Aksara, saya mau buat undangan digital")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-light"
            >
              Chat WhatsApp <span aria-hidden>→</span>
            </a>
            <a href="#template" className="btn btn-outline-light">
              Lihat Template Dulu
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-ink pb-[max(2rem,env(safe-area-inset-bottom))] pt-[clamp(56px,6vw,86px)] text-cream/60">
        <div className="wrap">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div>
              <div className="mb-4 flex items-baseline gap-2.5 text-cream">
                <b className="font-serif text-2xl font-medium uppercase tracking-[0.26em]">Aksara</b>
                <i className="text-[0.54rem] not-italic uppercase tracking-[0.3em] opacity-60">
                  Undangan
                </i>
              </div>
              <p className="max-w-[34ch] text-[0.92rem]">
                Studio undangan pernikahan digital. Merancang halaman kecil yang jadi kesan
                pertama hari besar kalian.
              </p>
            </div>

            <div>
              <h5 className="mb-5 text-[0.66rem] uppercase tracking-[0.24em] text-gold-2">Template</h5>
              <ul className="grid gap-2.5 text-[0.9rem]">
                <li><a href="/undangan/ariana-radhitya" className="tap hover:text-gold-2">Luminous</a></li>
                <li><a href="/undangan/salma-bimo" className="tap hover:text-gold-2">Botanica</a></li>
                <li><a href="/undangan/larasati-panji" className="tap hover:text-gold-2">Kirana</a></li>
                <li><a href="/undangan/naya-ardhan" className="tap hover:text-gold-2">Editorial</a></li>
              </ul>
            </div>

            <div>
              <h5 className="mb-5 text-[0.66rem] uppercase tracking-[0.24em] text-gold-2">Perusahaan</h5>
              <ul className="grid gap-2.5 text-[0.9rem]">
                <li><a href="#kisah" className="tap hover:text-gold-2">Tentang</a></li>
                <li><a href="#harga" className="tap hover:text-gold-2">Harga</a></li>
                <li><a href="#faq" className="tap hover:text-gold-2">FAQ</a></li>
                <li><a href="#kontak" className="tap hover:text-gold-2">Kerja sama vendor</a></li>
              </ul>
            </div>

            <div>
              <h5 className="mb-5 text-[0.66rem] uppercase tracking-[0.24em] text-gold-2">Kontak</h5>
              <ul className="grid gap-2.5 text-[0.9rem]">
                <li><a href={`https://wa.me/${WA_NUMBER}`} className="tap hover:text-gold-2">WhatsApp · 0812-3456-7890</a></li>
                <li><a href="mailto:halo@aksara.id" className="tap hover:text-gold-2">halo@aksara.id</a></li>
                <li><a href="#" className="tap hover:text-gold-2">Instagram · @aksara.undangan</a></li>
                <li>Senin–Sabtu, 09.00–20.00 WIB</li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-6 text-[0.76rem]">
            <span>© 2026 Aksara Undangan. Dibuat di Indonesia.</span>
            <span>Syarat &amp; Ketentuan · Kebijakan Privasi</span>
          </div>
        </div>
      </footer>

      <FloatingWa />
      <MobileCta />
    </>
  );
}
