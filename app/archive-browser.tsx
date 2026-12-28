"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { filterExhibits, type ArchiveSort } from "./catalog";
import type { Exhibit } from "./exhibits";
import { ExhibitDialog } from "./exhibit-dialog";
import { markExplored, togglePin, usePins } from "./visitor-state";
import { WindowPanel } from "./window-panel";

export function ArchiveBrowser({ saved = false }: { saved?: boolean }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<ArchiveSort>("accession");
  const [selected, setSelected] = useState<Exhibit | null>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const collection = useRef<HTMLDivElement>(null);
  const { pins, ready } = usePins();
  const results = filterExhibits("all", query, sort).filter(({ id }) => !saved || pins.includes(id));

  useEffect(() => {
    if (!selected && trigger.current) {
      (trigger.current.isConnected ? trigger.current : collection.current)?.focus({ preventScroll: true });
      trigger.current = null;
    }
  }, [selected]);

  function open(exhibit: Exhibit) {
    markExplored(exhibit.id);
    setSelected(exhibit);
  }

  return (
    <WindowPanel title={saved ? "Saved Websites" : "Search the Collection"} file={saved ? "PERSONAL_DOSSIER.EXE" : "ARCHIVE_EXPLORER.EXE"}>
      <div ref={collection} tabIndex={-1}>
        {!saved && <div className="win98-inset bg-[#ebe8ef] p-3 flex flex-wrap items-end gap-3 mb-4 font-tech">
          <label className="flex-1 min-w-40">Search exhibits
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)}
              placeholder="Title, category, or description" className="win98-inset block w-full px-2 py-1" />
          </label>
          <label>Sort by
            <select value={sort} onChange={(event) => setSort(event.target.value as ArchiveSort)} className="win98-inset block px-2 py-1">
              <option value="title">Title</option><option value="category">Category</option><option value="accession">Archival ID</option>
            </select>
          </label>
        </div>}
        <p role="status" className="font-mono-retro text-xs mb-3">
          {saved && !ready ? "Reading saved artifacts…" : `${results.length} ${saved ? "saved" : "matching"} ${results.length === 1 ? "artifact" : "artifacts"}`}
        </p>
        {ready && saved && !results.length && <p>Your collection is empty. Use the star beside any exhibit to keep it here. <Link href="/" className="underline text-primary">Browse exhibitions</Link></p>}
        {!saved && !results.length && <p>No exhibits match that search. <button type="button" className="win98-btn px-2" onClick={() => setQuery("")}>Clear search</button></p>}
        {results.length > 0 && <ul className="win98-inset divide-y divide-outline-variant bg-white">
          {results.map((exhibit) => (
            <li key={exhibit.id} className="flex items-center gap-2 px-2 py-1.5 hover:bg-surface-container"
              onDoubleClick={(event) => {
                if ((event.target as Element).closest("button")) return;
                trigger.current = event.currentTarget.querySelector("button");
                open(exhibit);
              }}>
              <button type="button" className="flex flex-1 min-w-0 items-center gap-2 text-left px-1 py-1 hover:text-primary"
                onClick={(event) => { trigger.current = event.currentTarget; open(exhibit); }}>
                <span aria-hidden="true" className="material-symbols-outlined text-primary">description</span>
                <span className="min-w-0"><span className="block font-tech font-bold">{exhibit.title}</span>
                  <span className="font-mono-retro text-xs text-on-surface-variant">{exhibit.accession} · {exhibit.category} · {exhibit.dateLabel}</span></span>
              </button>
              <button type="button" aria-pressed={pins.includes(exhibit.id)} aria-label={`${pins.includes(exhibit.id) ? "Unsave" : "Save"} ${exhibit.title}`}
                className="win98-btn shrink-0 px-2 py-1 font-tech text-xs" onClick={(event) => {
                  togglePin(exhibit.id);
                  if (saved) collection.current?.focus({ preventScroll: true });
                  event.stopPropagation();
                }}>{pins.includes(exhibit.id) ? "Unpin" : "Pin"}</button>
            </li>
          ))}
        </ul>}
      </div>
      {selected && <ExhibitDialog exhibit={selected} onExplore={open} onDismiss={() => setSelected(null)} />}
    </WindowPanel>
  );
}

