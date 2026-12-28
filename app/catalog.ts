import { exhibits, type Exhibit } from "./exhibits.ts";

export const categories = ["internet", "science", "design", "culture"] as const;
export const destinations = [
  { href: "/", label: "Explore", icon: "folder_open" },
  { href: "/rooms", label: "Rooms", icon: "door_open" },
  { href: "/archive", label: "Search", icon: "inventory_2" },
  { href: "/curators-notes", label: "About", icon: "edit_note" },
  { href: "/submit", label: "Curiosity Notebook", icon: "drive_file_move" },
  { href: "/saved", label: "Saved", icon: "star" },
  { href: "/rabbit-hole", label: "Discovery Trail", icon: "travel_explore" },
] as const;

export function validateIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const known = new Set(exhibits.map(({ id }) => id));
  return [...new Set(value.filter((id): id is string => typeof id === "string" && known.has(id)))];
}

export function decodeIds(snapshot: string): string[] {
  try { return validateIds(JSON.parse(snapshot)); } catch { return []; }
}

export type ArchiveSort = "title" | "category" | "accession";

export function filterExhibits(category = "all", query = "", sort?: ArchiveSort): Exhibit[] {
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = exhibits.filter((exhibit) =>
    (category === "all" || exhibit.category === category) &&
    words.every((word) => [exhibit.title, exhibit.category, exhibit.room, exhibit.summary, ...exhibit.paragraphs]
      .join(" ").toLowerCase().includes(word)),
  );
  return sort ? matches.sort((a, b) => a[sort].localeCompare(b[sort]) || a.title.localeCompare(b.title)) : matches;
}

export const connections = Object.fromEntries(exhibits.map((exhibit) => [exhibit.id, exhibit.related[0]]));

export function surpriseExhibit(current?: string, visited: readonly string[] = [], random = Math.random) {
  const others = exhibits.filter(({ id }) => id !== current);
  const unseen = others.filter(({ id }) => !visited.includes(id));
  const pool = unseen.length ? unseen : others;
  return pool[Math.floor(random() * pool.length)];
}

