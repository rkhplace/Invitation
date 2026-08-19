import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Invitation from "@/components/invite/Invitation";
import { INVITATIONS, getInvitation, unsplash } from "@/lib/invitations";

export function generateStaticParams() {
  return INVITATIONS.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/undangan/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const inv = getInvitation(slug);
  if (!inv) return { title: "Undangan tidak ditemukan" };

  const bride = inv.bride.name.split(" ")[0];
  const groom = inv.groom.name.split(" ")[0];
  const title = `${bride} & ${groom}`;
  const description = `Undangan pernikahan ${bride} & ${groom} · ${inv.dateLabel}. Template ${inv.templateLabel} oleh Aksara.`;

  return {
    title,
    description,
    openGraph: {
      title: `${title} — Undangan Pernikahan`,
      description,
      images: [{ url: unsplash(inv.photos.cover, 1200) }],
    },
  };
}

export default async function Page({
  params,
  searchParams,
}: PageProps<"/undangan/[slug]">) {
  const { slug } = await params;
  const inv = getInvitation(slug);
  if (!inv) notFound();

  // ?to=Nama%20Tamu — the personalised link sent to each guest.
  const sp = await searchParams;
  const raw = sp.to;
  const guestName =
    typeof raw === "string" && raw.trim() ? raw.trim().slice(0, 60) : undefined;

  return <Invitation data={inv} guestName={guestName} />;
}
