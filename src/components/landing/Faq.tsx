"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const QA = [
  {
    q: "Berapa lama undangan saya jadi?",
    a: "Draf pertama maksimal 2×24 jam sejak data dan foto lengkap kami terima. Untuk paket Platinum yang butuh ilustrasi khusus, umumnya 4–5 hari. Ada layanan kilat 12 jam dengan biaya tambahan.",
  },
  {
    q: "Bisa ganti warna dan huruf sesuai tema saya?",
    a: "Bisa. Warna, jenis huruf, dan urutan bagian bisa disesuaikan di semua paket. Paket Platinum bahkan dirancang ulang dari nol mengikuti moodboard kalian.",
  },
  {
    q: "Apakah tautannya hangus setelah acara?",
    a: "Tidak langsung. Silver aktif 6 bulan, Gold 12 bulan, Platinum selamanya. Masa aktif bisa diperpanjang kapan saja seharga Rp 49rb per tahun, dan semua ucapan tamu tetap tersimpan.",
  },
  {
    q: "Bagaimana cara mengirim ke tamu?",
    a: "Kalian mengunggah daftar nama tamu, lalu sistem membuat satu tautan personal untuk masing-masing. Tinggal salin pesan siap kirim ke WhatsApp — nama tamu otomatis muncul di sampul undangan mereka.",
  },
  {
    q: "Apakah data tamu dan RSVP kami aman?",
    a: "Data hanya bisa diakses lewat dasbor pribadi kalian dan tidak pernah kami bagikan ke pihak lain. Setelah masa aktif berakhir, kalian bisa mengunduh seluruh data RSVP dan ucapan dalam format Excel.",
  },
  {
    q: "Kalau ada salah ketik menjelang hari H?",
    a: "Kirim pesan ke WhatsApp kami kapan saja. Perbaikan teks seperti nama, jam, atau alamat kami kerjakan hari itu juga tanpa biaya — termasuk di luar jam kerja pada minggu acara kalian.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-8 border-t border-line">
      {QA.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="border-b border-line">
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-5 py-5 text-left font-serif text-[clamp(1.1rem,1.8vw,1.45rem)] leading-snug transition-colors hover:text-gold"
            >
              {item.q}
              <span className="relative mt-1 h-3 w-3 flex-none">
                <span className="absolute left-0 top-1/2 h-px w-3 bg-current" />
                <motion.span
                  animate={{ rotate: isOpen ? 0 : 90, opacity: isOpen ? 0 : 1 }}
                  transition={{ duration: 0.35 }}
                  className="absolute left-0 top-1/2 block h-px w-3 bg-current"
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[70ch] pb-6 pr-4 text-[0.95rem] text-ink-3">{item.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
