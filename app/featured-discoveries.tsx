"use client";
import Link from "next/link";
import { useState } from "react";
import { exhibits } from "./exhibits";
import { DiscoveryTile } from "./discovery-tile";
const discoveries = exhibits.filter((item) => !item.permanent);
export function FeaturedDiscoveries() {
  const [offset, setOffset] = useState(0);
  const featured = Array.from({ length: 2 }, (_, index) => discoveries[(offset + index) % discoveries.length]);
  return <section aria-label="New discoveries" className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <h2 className="font-display-lg text-2xl font-bold">A different corner of the internet</h2>
      <button className="win98-btn px-3 py-2 text-sm font-tech" onClick={() => setOffset((offset + 2) % discoveries.length)}>Show two more</button>
    </div>
    <div aria-live="polite" className="grid gap-6 md:grid-cols-2">{featured.map((exhibit) => <DiscoveryTile key={exhibit.id} exhibit={exhibit} />)}</div>
    <Link href="/rooms" className="text-primary underline">Explore all themed rooms →</Link>
  </section>;
}

