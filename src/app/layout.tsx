import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost, Parisienne } from "next/font/google";
import SmoothScroll from "@/components/providers/SmoothScroll";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500"],
  display: "swap",
});

const parisienne = Parisienne({
  variable: "--font-parisienne",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aksara.id"),
  title: {
    default: "AKSARA — Undangan Pernikahan Digital",
    template: "%s — AKSARA",
  },
  description:
    "Website undangan pernikahan digital yang dirancang tangan. RSVP real-time, amplop digital, galeri, dan buku tamu. Siap dalam 48 jam.",
  keywords: [
    "undangan pernikahan digital",
    "undangan website",
    "undangan nikah online",
    "wedding invitation Indonesia",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Aksara Undangan",
    title: "AKSARA — Undangan Pernikahan Digital",
    description:
      "Bukan template pasaran. Setiap undangan dirancang mengikuti warna, tipografi, dan cerita kalian.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Lets the page paint under the notch and home indicator; every fixed
  // element pads itself with env(safe-area-inset-*).
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF8F3" },
    { media: "(prefers-color-scheme: dark)", color: "#14110F" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${cormorant.variable} ${jost.variable} ${parisienne.variable} antialiased`}
    >
      <head>
        {/* Framer Motion inlines the hidden start state during SSR.
            If JS never arrives, reveal everything rather than show a blank page. */}
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}[data-line-reveal] span{transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
