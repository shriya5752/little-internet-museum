export type RoomId = "permanent" | "signals" | "memory" | "visual" | "maps" | "science";
export type RelatedExhibit = { id: string; reason: string };
export type Exhibit = {
  id: string;
  slug: string;
  title: string;
  category: string;
  room: RoomId;
  permanent: boolean;
  accession: string;
  summary: string;
  dateLabel: string;
  collection: string;
  status: string;
  detailCategory: string;
  date: string;
  detailTitle: string;
  paragraphs: string[];
  curatorNote: string;
  source: string;
  creator?: { name: string; website?: string };
  originalUrl?: string;
  availability: "available" | "limited" | "unverified";
  verifiedOn?: string;
  accessNote: string;
  mission: string;
  related: RelatedExhibit[];
  references: { title: string; url: string }[];
  artwork: {
    kind: string;
    credit: string;
    preview?: { src: string; alt: string; sourceUrl: string; capturedOn?: string; providedByUser?: boolean; width: number; height: number };
    unavailableReason?: string;
  };
  image?: string;
  alt?: string;
  graphicTitle?: string;
  graphicDescription?: string;
};

export const rooms: { id: RoomId; title: string; description: string }[] = [
  { id: "signals", title: "Signals & Distance", description: "Hear a place, borrow a view, and notice life elsewhere." },
  { id: "memory", title: "Web Memory", description: "Follow traces of interfaces, pages, and ideas that came before." },
  { id: "visual", title: "Visual Explanations", description: "Stories that give you something to investigate." },
  { id: "maps", title: "Maps & Patterns", description: "Change scale and see a familiar place or relationship differently." },
  { id: "science", title: "Science & Participation", description: "Explore research data and ways to take part." },
];

