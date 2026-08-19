# AKSARA — Undangan Pernikahan Digital

Landing page bisnis + sistem undangan pernikahan, dibangun di atas stack yang
tahan banting untuk efek scroll.

## Stack & alasannya

| Bagian | Pilihan | Kenapa |
|---|---|---|
| Framework | **Next.js 16** (App Router) | Route dinamis per klien, API route untuk RSVP, SSR untuk SEO |
| Bahasa | **TypeScript** | Data undangan punya bentuk yang ketat — salah ketik ketahuan saat build |
| Styling | **Tailwind v4** | Token desain didefinisikan di CSS (`@theme`), bukan file config JS |
| Animasi | **Framer Motion** (`motion` v13) | `whileInView`, `useScroll`/`useTransform`, `AnimatePresence`, dan gestur drag — semuanya idiomatik React |
| Smooth scroll | **Lenis** — desktop saja | Inersia yang bikin parallax terasa mahal, tapi merusak momentum native di ponsel |

**Kenapa Lenis dimatikan di ponsel.** Mayoritas tamu membuka undangan dari HP, dan
pustaka smooth-scroll justru merugikan di sana: ia menggantikan kurva momentum
bawaan OS, berkelahi dengan rubber-banding iOS, dan menambah satu frame latensi
pada tiap usapan. Perangkat sentuh memakai scroll native (`(pointer: fine)` di
`src/components/providers/SmoothScroll.tsx`).

Framer Motion menangani seluruh animasi — termasuk scroll horizontal ter-pin, yang
dibangun dari `position: sticky` + `useScroll` tanpa pustaka tambahan.

## Menjalankan

```bash
npm install
npm run dev
```

Buka <http://localhost:3000>. Untuk build produksi: `npm run build && npm start`.

## Struktur

```
src/
  app/
    page.tsx                  Landing page
    layout.tsx                Font (self-hosted) + provider smooth scroll
    globals.css               Token desain + kelas komponen + tema undangan
    undangan/[slug]/page.tsx  Halaman undangan per klien
    api/rsvp/route.ts         GET/POST RSVP
  components/
    motion/                   Reveal, Parallax, LineReveal — primitif GSAP
    landing/                  Nav, Marquee, HorizontalShowcase, Faq, Counter…
    invite/                   Invitation, Countdown, Gallery, Rsvp, CopyRow
    providers/SmoothScroll    Lenis ↔ GSAP ticker
  lib/
    invitations.ts            Data + tema tiap undangan
    templates.ts              Copy untuk showcase di landing
    rsvp-store.ts             Penyimpanan RSVP berbasis file
    smooth.ts                 Handle Lenis (scrollTo, lock scroll)
```

## Menambah klien baru

Tambahkan satu objek di `src/lib/invitations.ts`. Itu saja — halaman, metadata SEO,
countdown, peta, dan endpoint RSVP-nya ikut terbentuk. Empat template yang ada
(Luminous, Botanica, Kirana, Editorial) hanyalah empat konfigurasi `theme` berbeda:

- `layout` — `column` (kolom selebar ponsel) atau `wide` (full-width)
- `frame` — `double` · `arch` · `gunungan` · `none`
- `pattern` — `kawung` untuk motif batik, atau `null`
- `script` — nama mempelai pakai huruf tulis tangan
- `gallery` — `mosaic` atau `rail` (geser horizontal)
- `themeToggle` + `themeDark` — sakelar terang/gelap

## Nama tamu otomatis

```
/undangan/ariana-radhitya?to=Bapak%20Hendra%20%26%20Keluarga
```

Nama dibaca di server (`searchParams`), jadi sudah benar sejak HTML pertama —
tidak ada kedipan "Tamu Undangan" sebelum berganti.

## Efek scroll yang dipakai

| Efek | Di mana | Teknik |
|---|---|---|
| Parallax latar | Hero, CTA, foto profil | `useScroll` + `useTransform` (travel dipangkas 55% di ponsel) |
| Reveal berurutan | Hampir semua bagian | `whileInView` + `viewport={{ once: true }}` |
| Reveal per baris | Judul hero & CTA | Mask + `staggerChildren` |
| **Scroll horizontal ter-pin** | Showcase template (desktop) | `position: sticky` + `useScroll` → `x` |
| **Carousel geser** | Showcase template (ponsel) | Scroll-snap native, tanpa JS |
| Bilah progres | Atas halaman | `scrollYProgress` + `useSpring` → `scaleX` |
| Nav sembunyi/muncul | Saat gulir turun/naik | `useMotionValueEvent` |
| Bilah aksi lengket | Ponsel, setelah hero | `AnimatePresence` |
| Lightbox tarik-untuk-tutup | Galeri undangan | `drag="y"` + `onDragEnd` |
| Marquee tak putus | Bawah hero | `animate={{ x: ["0%","-50%"] }}` |

Semua menghormati `prefers-reduced-motion` lewat `useReducedMotion()`.

## Catatan mobile

- Semua target sentuh minimal 44×44 px; input 16px agar iOS tidak auto-zoom saat fokus.
- `viewportFit: "cover"` + `env(safe-area-inset-*)` pada tiap elemen melayang.
- Sampul undangan memakai `min-h-svh` + `overflow-y-auto`, jadi di layar pendek ia
  **menggulir**, bukan memotong tombol "Buka Undangan".
- Kunci scroll memakai `position: fixed` pada body agar iOS tidak rubber-banding
  di belakang sampul/lightbox, lalu memulihkan posisi gulir saat dilepas.
- `Parallax` memangkas jarak gerak di ponsel — repaint gambar besar mahal di sana.

## Yang masih perlu dikerjakan sebelum dijual

1. **Penyimpanan RSVP.** `src/lib/rsvp-store.ts` menulis ke `.data/rsvp.json`.
   Cukup untuk demo dan datanya benar-benar sampai ke server, tapi tulis-bersamaan
   bisa saling menimpa dan filesystem serverless bersifat sementara. Ganti fungsi
   `read`/`write` dengan Postgres, Supabase, atau Google Sheets sebelum dipakai nyata.
2. **Belum ada autentikasi dasbor.** Endpoint `GET /api/rsvp` masih terbuka.
   Tambahkan proteksi sebelum menaruh data tamu asli di sana.
3. **Musik latar.** Taruh berkas di `public/audio/song.mp3`. Tanpa itu tombolnya
   tetap ada tapi diam. Pakai musik bebas royalti.
4. **Foto masih dari Unsplash.** Aman untuk demo, ganti dengan foto klien asli.
5. **Nomor WhatsApp, e-mail, dan semua nomor rekening masih contoh.** Ganti sebelum tayang.

## Catatan

Versi statis pertama (HTML/CSS/JS murni) masih tersimpan di `../aksara-undangan`
sebagai referensi desain. Rencana bisnis ada di `../aksara-undangan/RENCANA-BISNIS.md`.
