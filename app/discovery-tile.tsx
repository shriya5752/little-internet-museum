import Link from "next/link";
import type { Exhibit } from "./exhibits";
import { ExhibitMedia } from "./exhibit-media";
export function DiscoveryTile({ exhibit }: { exhibit: Exhibit }) {
  return <article className="win98-box p-1">
    <p className="bg-win-title-blue text-white font-tech text-xs px-2 py-1">{exhibit.accession}</p>
    <div className="bg-[#f8f6fa] p-3 space-y-3">
      <ExhibitMedia exhibit={exhibit} />
      <h3 className="font-display-lg text-xl font-bold"><Link className="hover:text-primary underline" href={"/exhibits/" + exhibit.slug}>{exhibit.title}</Link></h3>
      <p className="text-sm">{exhibit.summary}</p>
      <a className="win98-btn inline-block px-3 py-1 text-primary font-tech text-sm" href={exhibit.originalUrl} target="_blank" rel="noopener noreferrer">Visit Original ↗<span className="sr-only"> (opens in a new tab)</span></a>
    </div>
  </article>;
}

