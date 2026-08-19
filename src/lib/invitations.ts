/**
 * One record per client invitation. Adding a new client is adding an
 * entry here — that is the whole point of moving off hand-built HTML.
 */

export type Theme = {
  /** Page + panel colours. */
  bg: string;
  panel: string;
  panel2: string;
  fg: string;
  muted: string;
  accent: string;
  accentSoft: string;
  /** Scrim laid over the cover photo. */
  coverScrim: string;
  /** Column = phone-width card centred on an ambient backdrop. */
  layout: "column" | "wide";
  /** Decorative photo frame on the cover and couple photo. */
  frame: "double" | "arch" | "gunungan" | "none";
  /** Repeating batik-derived motif behind alternating sections. */
  pattern: "kawung" | null;
  /** Names set in a script face instead of the serif. */
  script: boolean;
  /** Gallery presentation. */
  gallery: "mosaic" | "rail";
  /** Offer a light/dark switch. */
  themeToggle: boolean;
  /**
   * Ambient particles drifting behind the content.
   * "dust" = slow gold shimmer, "petals" = falling blossom,
   * "none" = deliberate restraint (Editorial earns its calm).
   */
  ambient: "dust" | "petals" | "none";
};

export type Person = {
  name: string;
  honorific: string;
  parents: string;
  instagram: string;
};

export type EventItem = {
  title: string;
  dateLabel: string;
  time: string;
  venue: string;
  address: string;
  mapQuery: string;
};

export type Invitation = {
  slug: string;
  template: string;
  templateLabel: string;
  bride: Person;
  groom: Person;
  /** ISO 8601 with offset — drives the countdown. */
  startsAt: string;
  dateLabel: string;
  shortDate: string;
  city: string;
  coverKind: string;
  quote: { text: string; cite: string };
  events: EventItem[];
  ceremonies?: { title: string; note: string; when: string }[];
  story: { year: string; title: string; text: string }[];
  gallery: string[];
  photos: { cover: string; couple: string; closing: string; quote: string };
  gifts: { bank: string; number: string; holder: string }[];
  shipping: { lines: string[]; receiver: string; phone: string };
  rsvpDeadline: string;
  /** Language tweaks — Kirana uses Javanese wording. */
  words: {
    attend: string;
    attendYes: string;
    attendNo: string;
    thanks: string;
    closing: string;
    amp: string;
  };
  seedWishes: { name: string; status: string; message: string }[];
  theme: Theme;
  /** Palette used when theme.themeToggle is on and the guest picks dark. */
  themeDark?: Pick<
    Theme,
    "bg" | "panel" | "panel2" | "fg" | "muted" | "accent" | "accentSoft"
  >;
};

const DEFAULT_WORDS: Invitation["words"] = {
  attend: "Konfirmasi kehadiran",
  attendYes: "Ya, saya akan hadir",
  attendNo: "Maaf, berhalangan",
  thanks: "Terima Kasih",
  closing:
    "Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
  amp: "&",
};

export const INVITATIONS: Invitation[] = [
  /* ---------------------------------------------------------------- */
  {
    slug: "ariana-radhitya",
    template: "luminous",
    templateLabel: "Modern Luxury",
    bride: {
      name: "Ariana Kusuma",
      honorific: "S.Ds.",
      parents: "Putri pertama dari Bapak H. Suryana Kusuma & Ibu Hj. Ratnaningsih",
      instagram: "arianakusuma",
    },
    groom: {
      name: "Radhitya Pratama",
      honorific: "S.T., M.M.",
      parents: "Putra kedua dari Bapak Ir. Bambang Pratama & Ibu Sulastri",
      instagram: "radhityapratama",
    },
    startsAt: "2026-11-14T08:00:00+07:00",
    dateLabel: "Sabtu, 14 November 2026",
    shortDate: "14.11.2026",
    city: "Jakarta",
    coverKind: "The Wedding Of",
    quote: {
      text: "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan hidup dari jenismu sendiri, supaya kamu mendapat ketenangan di sisinya.",
      cite: "QS. Ar-Rum : 21",
    },
    events: [
      {
        title: "Akad Nikah",
        dateLabel: "Sabtu, 14 November 2026",
        time: "08.00 – 10.00 WIB",
        venue: "Masjid Agung Sunda Kelapa",
        address: "Jl. Taman Sunda Kelapa No. 16, Menteng, Jakarta Pusat",
        mapQuery: "Masjid Agung Sunda Kelapa Jakarta",
      },
      {
        title: "Resepsi",
        dateLabel: "Sabtu, 14 November 2026",
        time: "11.00 – 14.00 WIB",
        venue: "Grand Ballroom, Hotel Bidakara",
        address: "Jl. Jend. Gatot Subroto Kav. 71–73, Jakarta Selatan",
        mapQuery: "Hotel Bidakara Jakarta",
      },
    ],
    story: [
      { year: "2019", title: "Pertemuan pertama", text: "Satu proyek kampus, dua orang yang awalnya tidak menyukai cara kerja masing-masing." },
      { year: "2021", title: "Mulai bersama", text: "Setelah dua tahun berteman, akhirnya salah satu berani mengakui bahwa ini bukan sekadar pertemanan." },
      { year: "Maret 2026", title: "Lamaran", text: "Di ruang tamu yang sama tempat kami pertama kali dikenalkan kepada keluarga." },
      { year: "14 November 2026", title: "Hari bahagia", text: "Dan kami memohon doa restu Bapak/Ibu untuk babak yang baru ini." },
    ],
    gallery: [
      "photo-1541700513212-79f419c0221d",
      "photo-1678782086537-0cefd87257b6",
      "photo-1676027649792-9e6b014a0e2f",
      "photo-1723832348105-2e69f948135a",
      "photo-1677768061409-3d4fbd0250d1",
      "photo-1738898179451-b5fc497f9f8e",
    ],
    photos: {
      cover: "photo-1723832348140-a2d9eb1753b1",
      couple: "photo-1541700513212-79f419c0221d",
      closing: "photo-1768777270882-9f74939fee50",
      quote: "photo-1712314947761-a8d718bd8c32",
    },
    gifts: [
      { bank: "Bank BCA", number: "1234567890", holder: "Ariana Kusuma" },
      { bank: "Bank Mandiri", number: "9876543210", holder: "Radhitya Pratama" },
    ],
    shipping: {
      lines: ["Jl. Kemang Selatan VIII No. 12", "Jakarta Selatan 12730"],
      receiver: "Ariana Kusuma",
      phone: "0812-3456-7890",
    },
    rsvpDeadline: "1 November 2026",
    words: DEFAULT_WORDS,
    seedWishes: [
      { name: "Keluarga Besar Wirjono", status: "Hadir", message: "Selamat menempuh hidup baru. Semoga menjadi keluarga sakinah, mawaddah, warahmah." },
      { name: "Dewi Anggraini", status: "Hadir", message: "Akhirnyaaa! Bahagia terus ya kalian berdua. Sampai ketemu di Bidakara." },
      { name: "Rangga Saputra", status: "Berhalangan", message: "Maaf belum bisa hadir karena tugas di luar kota. Doa terbaik dari jauh." },
    ],
    theme: {
      bg: "#0C0A09",
      panel: "#12100E",
      panel2: "#191512",
      fg: "#E8DFD2",
      muted: "#9B9086",
      accent: "#C7A36A",
      accentSoft: "#8A6A3C",
      coverScrim: "linear-gradient(rgba(8,7,6,.62), rgba(8,7,6,.86))",
      layout: "column",
      frame: "double",
      pattern: null,
      script: false,
      gallery: "mosaic",
      themeToggle: false,
      ambient: "dust",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "salma-bimo",
    template: "botanica",
    templateLabel: "Garden & Floral",
    bride: {
      name: "Salma Nabila",
      honorific: "S.Psi.",
      parents: "Putri kedua dari Bapak Drs. Ahmad Fauzi & Ibu Retno Wulandari",
      instagram: "salmanabila",
    },
    groom: {
      name: "Bimo Anggara",
      honorific: "S.Kom.",
      parents: "Putra pertama dari Bapak Widodo Anggara & Ibu Sri Handayani",
      instagram: "bimoanggara",
    },
    startsAt: "2026-09-20T07:30:00+07:00",
    dateLabel: "Minggu, 20 September 2026",
    shortDate: "20.09.2026",
    city: "Bandung",
    coverKind: "The Wedding Of",
    quote: {
      text: "Cinta yang tumbuh perlahan, seperti taman — disiram sabar, dirawat setia, dan mekar pada waktunya.",
      cite: "Untuk kalian yang berbahagia",
    },
    events: [
      {
        title: "Akad Nikah",
        dateLabel: "Minggu, 20 September 2026",
        time: "07.30 – 09.30 WIB",
        venue: "Kediaman Mempelai Wanita",
        address: "Jl. Cisitu Indah VI No. 8, Dago, Bandung",
        mapQuery: "Cisitu Indah Dago Bandung",
      },
      {
        title: "Resepsi Kebun",
        dateLabel: "Minggu, 20 September 2026",
        time: "16.00 – 20.00 WIB",
        venue: "Padma Garden, Dago Pakar",
        address: "Jl. Bukit Pakar Timur No. 90, Bandung",
        mapQuery: "Dago Pakar Bandung",
      },
    ],
    story: [
      { year: "2020", title: "Tetangga kos", text: "Bertemu karena saling menitipkan tanaman saat mudik. Satu tanaman itu masih hidup sampai sekarang." },
      { year: "2022", title: "Perjalanan pertama", text: "Naik gunung berdua, salah jalur, dan justru di situ tahu bahwa kami cocok menghadapi masalah bersama." },
      { year: "Februari 2026", title: "Lamaran", text: "Di kebun belakang rumah, di antara tanaman yang dulu kami rawat bergantian." },
      { year: "20 September 2026", title: "Menikah", text: "Dan kami ingin merayakannya bersama orang-orang terdekat kami." },
    ],
    gallery: [
      "photo-1650377509454-1bbd8392e122",
      "photo-1480511361210-b1b966c8d614",
      "photo-1515096788709-a3cf4ce0a4a6",
      "photo-1772127822514-682aeffcc0d3",
      "photo-1739909198159-a834175bd911",
      "photo-1676734627786-a3662ff6a243",
    ],
    photos: {
      cover: "photo-1601379329542-31c59347e2b8",
      couple: "photo-1650377509454-1bbd8392e122",
      closing: "photo-1772127822514-682aeffcc0d3",
      quote: "photo-1518281472153-7089d76c4799",
    },
    gifts: [
      { bank: "Bank BNI", number: "0881234567", holder: "Salma Nabila" },
      { bank: "Bank BRI", number: "3300221144", holder: "Bimo Anggara" },
    ],
    shipping: {
      lines: ["Jl. Cisitu Indah VI No. 8", "Dago, Bandung 40135"],
      receiver: "Salma Nabila",
      phone: "0813-2211-4455",
    },
    rsvpDeadline: "7 September 2026",
    words: { ...DEFAULT_WORDS, amp: "and" },
    seedWishes: [
      { name: "Keluarga Besar Fauzi", status: "Hadir", message: "Selamat menempuh hidup baru, semoga menjadi keluarga yang samawa dan penuh berkah." },
      { name: "Tika & Reza", status: "Hadir", message: "Kebunnya pasti cantik banget. Sampai ketemu di Dago!" },
      { name: "Om Hartono", status: "Berhalangan", message: "Maaf tidak bisa hadir. Doa restu selalu menyertai kalian berdua." },
    ],
    theme: {
      bg: "#F7F3EA",
      panel: "#F7F3EA",
      panel2: "#EFE9DD",
      fg: "#3D4436",
      muted: "#8A8778",
      accent: "#7C8B6F",
      accentSoft: "#C2704F",
      coverScrim: "linear-gradient(rgba(247,243,234,.82), rgba(247,243,234,.94))",
      layout: "column",
      frame: "arch",
      pattern: null,
      script: true,
      gallery: "mosaic",
      themeToggle: false,
      ambient: "petals",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "larasati-panji",
    template: "kirana",
    templateLabel: "Warisan Nusantara",
    bride: {
      name: "Larasati Ayuningtyas",
      honorific: "S.Sn.",
      parents: "Putri sulung dari Bapak R. Soebagyo Hadiningrat & Ibu Endang Pratiwi",
      instagram: "larasatiayu",
    },
    groom: {
      name: "Panji Nugroho",
      honorific: "S.T.",
      parents: "Putra bungsu dari Bapak Sutrisno Nugroho & Ibu Siti Rahayu",
      instagram: "panjinugroho",
    },
    startsAt: "2026-12-05T08:00:00+07:00",
    dateLabel: "Sabtu Legi, 5 Desember 2026",
    shortDate: "05.12.2026",
    city: "Yogyakarta",
    coverKind: "Nyuwun Pandonga",
    quote: {
      text: "Sing sapa temen bakal tinemu — siapa yang bersungguh-sungguh, akan menemukan apa yang dicarinya.",
      cite: "Paribasan Jawa",
    },
    events: [
      {
        title: "Ijab Qabul",
        dateLabel: "Sabtu, 5 Desember 2026",
        time: "08.00 – 09.30 WIB",
        venue: "Pendopo Ndalem Kaneman",
        address: "Jl. Kadipaten Kidul No. 44, Kraton, Yogyakarta",
        mapQuery: "Ndalem Kaneman Yogyakarta",
      },
      {
        title: "Pahargyan",
        dateLabel: "Sabtu, 5 Desember 2026",
        time: "19.00 – 22.00 WIB",
        venue: "Pendopo Agung Royal Ambarrukmo",
        address: "Jl. Laksda Adisucipto No. 81, Yogyakarta",
        mapQuery: "Royal Ambarrukmo Yogyakarta",
      },
    ],
    ceremonies: [
      { title: "Siraman", note: "Penyucian diri kedua calon mempelai di kediaman masing-masing", when: "3 Des" },
      { title: "Midodareni", note: "Malam pengantin perempuan menanti, ditemani keluarga terdekat", when: "4 Des" },
      { title: "Ijab Qabul", note: "Akad nikah di Pendopo Ndalem Kaneman", when: "5 Des" },
      { title: "Panggih", note: "Balangan gantal, ngidak endhog, dan sungkeman kepada orang tua", when: "5 Des" },
      { title: "Pahargyan", note: "Resepsi dan syukuran bersama para tamu undangan", when: "5 Des" },
    ],
    story: [
      { year: "2018", title: "Sanggar tari", text: "Bertemu di sanggar tari klasik, sama-sama dipaksa ikut oleh orang tua masing-masing." },
      { year: "2021", title: "Merantau", text: "Panji pindah ke Surabaya, Laras bertahan di Yogya. Tiga tahun pulang-pergi setiap akhir pekan." },
      { year: "Agustus 2026", title: "Lamaran", text: "Nontoni dan peningsetan di pendopo keluarga, dihadiri kedua keluarga besar." },
      { year: "5 Desember 2026", title: "Ijab Qabul", text: "Lan kula nyuwun pandonga pangestu saking panjenengan sedaya." },
    ],
    gallery: [
      "photo-1673073180049-9ef7846f28dd",
      "photo-1673073220743-ee78b02eb029",
      "photo-1623210412831-e29c8c5b81cf",
      "photo-1542897643-8158da5b4607",
      "photo-1525272149490-82288cb110a0",
      "photo-1627974158587-78602bcc87f3",
    ],
    photos: {
      cover: "photo-1650377509428-11e7fe8614a9",
      couple: "photo-1650377509488-724221735c19",
      closing: "photo-1525272149490-82288cb110a0",
      quote: "photo-1525272149490-82288cb110a0",
    },
    gifts: [
      { bank: "Bank BCA", number: "7720135986", holder: "Larasati Ayuningtyas" },
      { bank: "Bank BPD DIY", number: "0051447722", holder: "Panji Nugroho" },
    ],
    shipping: {
      lines: ["Jl. Kadipaten Kidul No. 44", "Kraton, Yogyakarta 55132"],
      receiver: "Larasati Ayuningtyas",
      phone: "0857-2200-1188",
    },
    rsvpDeadline: "20 November 2026",
    words: {
      attend: "Konfirmasi kerawuhan",
      attendYes: "Inggih, kula badhe rawuh",
      attendNo: "Nuwun sewu, berhalangan",
      thanks: "Matur Nuwun",
      closing:
        "Atas kerawuhan saha pandonga pangestunipun, kami sekeluarga ngaturaken agunging panuwun.",
      amp: "&",
    },
    seedWishes: [
      { name: "Keluarga Besar Hadiningrat", status: "Rawuh", message: "Mugi tansah pinaringan berkah, sakinah, mawaddah, warahmah." },
      { name: "Wisnu & Ratri", status: "Rawuh", message: "Selamat ya Laras, Panji! Pahargyannya pasti megah di Ambarrukmo." },
      { name: "Bulik Warsini", status: "Berhalangan", message: "Nuwun sewu dereng saged rawuh. Pandonga pangestu saking katebihan." },
    ],
    theme: {
      bg: "#3A1215",
      panel: "#4E1A1D",
      panel2: "#612326",
      fg: "#F3E8D6",
      muted: "#B79A88",
      accent: "#C99B45",
      accentSoft: "#8E6A2A",
      coverScrim: "linear-gradient(rgba(35,10,12,.68), rgba(35,10,12,.92))",
      layout: "column",
      frame: "gunungan",
      pattern: "kawung",
      script: false,
      gallery: "mosaic",
      themeToggle: false,
      ambient: "dust",
    },
  },

  /* ---------------------------------------------------------------- */
  {
    slug: "naya-ardhan",
    template: "editorial",
    templateLabel: "Minimalis Editorial",
    bride: {
      name: "Naya Alifia",
      honorific: "S.Ars.",
      parents: "Putri pertama dari Bapak Achmad Zulkarnain & Ibu Widya Saraswati",
      instagram: "nayaalifia",
    },
    groom: {
      name: "Ardhan Mahesa",
      honorific: "S.E., M.B.A.",
      parents: "Putra kedua dari Bapak Gunawan Mahesa & Ibu Lestari Ningsih",
      instagram: "ardhanmahesa",
    },
    startsAt: "2026-10-17T09:00:00+07:00",
    dateLabel: "Sabtu, 17 Oktober 2026",
    shortDate: "17.10.2026",
    city: "Jakarta",
    coverKind: "The Wedding Of",
    quote: {
      text: "Rumah bukan tempat yang kami bangun, melainkan orang yang kami pilih untuk pulang kepadanya.",
      cite: "Naya & Ardhan",
    },
    events: [
      {
        title: "Akad Nikah",
        dateLabel: "Sabtu, 17 Oktober 2026",
        time: "09.00 – 11.00 WIB",
        venue: "Plataran Menteng",
        address: "Jl. HOS Cokroaminoto No. 42, Jakarta Pusat",
        mapQuery: "Plataran Menteng Jakarta",
      },
      {
        title: "Resepsi",
        dateLabel: "Sabtu, 17 Oktober 2026",
        time: "18.00 – 21.00 WIB",
        venue: "The Ritz-Carlton Pacific Place",
        address: "Jl. Jend. Sudirman Kav. 52–53, Jakarta Selatan",
        mapQuery: "Ritz Carlton Pacific Place Jakarta",
      },
    ],
    story: [
      { year: "2017", title: "Satu studio", text: "Bertemu di studio arsitektur kampus, bersaing memperebutkan meja dekat jendela." },
      { year: "2019", title: "Beda benua", text: "Naya melanjutkan studi ke Delft, Ardhan ke Melbourne. Dua tahun beda zona waktu." },
      { year: "2023", title: "Pulang", text: "Keduanya kembali ke Jakarta dalam bulan yang sama, tanpa pernah merencanakannya." },
      { year: "Januari 2026", title: "Lamaran", text: "Di rooftop kantor lama, tempat mereka dulu makan siang setiap hari." },
      { year: "17 Oktober 2026", title: "Menikah", text: "Dan kami ingin merayakannya bersama orang-orang yang menemani sepanjang jalan." },
    ],
    gallery: [
      "photo-1741893043659-ca8b82a8b637",
      "photo-1758825178518-ca48833a6c57",
      "photo-1745681503277-00eef94c5a3d",
      "photo-1737749685390-0959c05aecbb",
      "photo-1521052313888-1181c2f5f406",
      "photo-1768777270882-9f74939fee50",
    ],
    photos: {
      cover: "photo-1738898179451-b5fc497f9f8e",
      couple: "photo-1603651308320-8006d20255c3",
      closing: "photo-1741893043659-ca8b82a8b637",
      quote: "photo-1521052313888-1181c2f5f406",
    },
    gifts: [
      { bank: "Bank BCA", number: "4420881753", holder: "Naya Alifia" },
      { bank: "Bank Permata", number: "9911027744", holder: "Ardhan Mahesa" },
    ],
    shipping: {
      lines: ["Jl. Wijaya Timur Raya No. 5", "Kebayoran Baru, Jakarta 12170"],
      receiver: "Naya Alifia",
      phone: "0811-9080-7070",
    },
    rsvpDeadline: "3 Oktober 2026",
    words: { ...DEFAULT_WORDS, amp: "and" },
    seedWishes: [
      { name: "Keluarga Besar Zulkarnain", status: "Hadir", message: "Selamat menempuh hidup baru. Semoga selalu dilimpahi kebahagiaan dan keberkahan." },
      { name: "Gita Prameswari", status: "Hadir", message: "Sembilan tahun akhirnya sampai juga di sini. Terharu banget, Nay!" },
      { name: "Fajar Ramadhan", status: "Berhalangan", message: "Maaf sedang di luar negeri. Semoga acaranya lancar sampai akhir." },
    ],
    theme: {
      bg: "#F7F5F1",
      panel: "#F7F5F1",
      panel2: "#EFECE5",
      fg: "#171717",
      muted: "#9A968E",
      accent: "#B4592F",
      accentSoft: "#5C5850",
      coverScrim: "linear-gradient(rgba(247,245,241,0), rgba(247,245,241,0))",
      layout: "wide",
      frame: "none",
      pattern: null,
      script: false,
      gallery: "rail",
      themeToggle: true,
      ambient: "none",
    },
    themeDark: {
      bg: "#121110",
      panel: "#121110",
      panel2: "#1A1917",
      fg: "#EDEAE4",
      muted: "#726D65",
      accent: "#D98A5E",
      accentSoft: "#A8A399",
    },
  },
];

export function getInvitation(slug: string) {
  return INVITATIONS.find((i) => i.slug === slug);
}

export function unsplash(id: string, w: number) {
  return `https://images.unsplash.com/${id}?w=${w}&q=80&auto=format&fit=crop`;
}
