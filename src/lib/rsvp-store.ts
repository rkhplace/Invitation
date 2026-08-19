import { promises as fs } from "node:fs";
import path from "node:path";
import { getInvitation } from "./invitations";

export type Wish = {
  id: string;
  name: string;
  status: string;
  guests: string;
  message: string;
  at: string;
};

/**
 * File-backed store — deliberately boring. It keeps the demo honest
 * (RSVP really does reach the server) without pulling in a database.
 *
 * Swap `read`/`write` for Postgres, Supabase, or Google Sheets before
 * running real weddings: concurrent writes here can clobber each other,
 * and serverless filesystems are ephemeral.
 */
const FILE = path.join(process.cwd(), ".data", "rsvp.json");

type Store = Record<string, Wish[]>;

async function read(): Promise<Store> {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8")) as Store;
  } catch {
    return {};
  }
}

async function write(store: Store) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(store, null, 2), "utf8");
}

/** Seed wishes ship with each invitation so a fresh demo is never empty. */
function seed(slug: string): Wish[] {
  const inv = getInvitation(slug);
  if (!inv) return [];
  return inv.seedWishes.map((w, i) => ({
    id: `seed-${i}`,
    name: w.name,
    status: w.status,
    guests: "—",
    message: w.message,
    at: new Date(2026, 6, 1 + i).toISOString(),
  }));
}

export async function listWishes(slug: string): Promise<Wish[]> {
  const store = await read();
  return [...(store[slug] ?? []), ...seed(slug)];
}

export async function addWish(
  slug: string,
  input: Omit<Wish, "id" | "at">,
): Promise<Wish> {
  const store = await read();
  const wish: Wish = {
    ...input,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    at: new Date().toISOString(),
  };
  store[slug] = [wish, ...(store[slug] ?? [])].slice(0, 200);
  await write(store);
  return wish;
}
