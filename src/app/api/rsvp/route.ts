import { NextResponse } from "next/server";
import { addWish, listWishes } from "@/lib/rsvp-store";

export const dynamic = "force-dynamic";

/** GET /api/rsvp?slug=ariana-radhitya */
export async function GET(req: Request) {
  const slug = new URL(req.url).searchParams.get("slug");
  if (!slug) {
    return NextResponse.json({ error: "slug wajib diisi" }, { status: 400 });
  }
  return NextResponse.json({ wishes: await listWishes(slug) });
}

/** POST /api/rsvp — body: { slug, name, status, guests, message } */
export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Body bukan JSON yang sah" }, { status: 400 });
  }

  const { slug, name, status, guests, message } = (body ?? {}) as Record<string, unknown>;

  if (typeof slug !== "string" || !slug.trim()) {
    return NextResponse.json({ error: "slug wajib diisi" }, { status: 400 });
  }
  if (typeof name !== "string" || !name.trim()) {
    return NextResponse.json({ error: "Nama wajib diisi" }, { status: 400 });
  }

  const wish = await addWish(slug, {
    name: name.trim().slice(0, 80),
    status: typeof status === "string" ? status.slice(0, 30) : "Hadir",
    guests: typeof guests === "string" ? guests.slice(0, 20) : "1 orang",
    message:
      typeof message === "string" && message.trim()
        ? message.trim().slice(0, 500)
        : "Selamat berbahagia!",
  });

  return NextResponse.json({ ok: true, wish }, { status: 201 });
}
