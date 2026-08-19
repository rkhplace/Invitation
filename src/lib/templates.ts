/** Marketing copy for the landing-page showcase. Maps onto INVITATIONS by slug. */
export type TemplateCard = {
  index: string;
  name: string;
  kind: string;
  blurb: string;
  swatches: string[];
  features: string[];
  image: string;
  demoSlug: string;
  tag?: string;
};

export const TEMPLATES: TemplateCard[] = [
  {
    index: "01",
    name: "Luminous",
    kind: "Modern Luxury",
    blurb:
      "Hitam pekat, emas sampanye, dan huruf serif tinggi. Untuk resepsi malam di ballroom yang ingin terasa seperti undangan gala.",
    swatches: ["#12100E", "#C7A36A", "#E8DFD2", "#8A6A3C"],
    features: ["Cover animasi", "Hitung mundur", "Amplop digital", "Galeri masonry"],
    image: "photo-1723832348140-a2d9eb1753b1",
    demoSlug: "ariana-radhitya",
    tag: "Terlaris",
  },
  {
    index: "02",
    name: "Botanica",
    kind: "Garden & Floral",
    blurb:
      "Sage, gading, dan bingkai lengkung yang lembut. Pas untuk akad pagi, pesta kebun, atau resepsi semi-outdoor.",
    swatches: ["#7C8B6F", "#EFE9DD", "#C2704F", "#3D4436"],
    features: ["Bingkai lengkung", "Love story", "RSVP", "Musik latar"],
    image: "photo-1742581659446-6260fc707e7d",
    demoSlug: "salma-bimo",
  },
  {
    index: "03",
    name: "Kirana",
    kind: "Warisan Nusantara",
    blurb:
      "Marun tua, prada emas, dan motif kawung yang digambar ulang jadi garis halus. Untuk akad adat dan pahargyan bernuansa Jawa.",
    swatches: ["#5C1F22", "#C99B45", "#F3E8D6", "#2A1A12"],
    features: ["Motif kawung", "Urutan acara adat", "Denah lokasi", "Amplop digital"],
    image: "photo-1650377509428-11e7fe8614a9",
    demoSlug: "larasati-panji",
    tag: "Baru",
  },
  {
    index: "04",
    name: "Editorial",
    kind: "Minimalis Editorial",
    blurb:
      "Ruang kosong yang lapang, satu warna aksen, dan tipografi besar. Untuk pasangan yang ingin undangan terasa tenang dan modern.",
    swatches: ["#F7F5F1", "#171717", "#B4592F", "#9A968E"],
    features: ["Tipografi besar", "Galeri geser", "Buku tamu", "Mode terang/gelap"],
    image: "photo-1738898179451-b5fc497f9f8e",
    demoSlug: "naya-ardhan",
  },
];
