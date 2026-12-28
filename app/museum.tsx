"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePins, togglePin, markExplored } from "./visitor-state";
import { filterExhibits } from "./catalog";
import { galleryPresentation } from "./gallery-presentation";
import { type Exhibit } from "./exhibits";
import { ExhibitMedia } from "./exhibit-media";
import { ExhibitDialog } from "./exhibit-dialog";
import { MuseumHero } from "./museum-chrome";

const categories = [["all", "All Websites"], ["internet", "Internet"], ["science", "Science"], ["design", "Design"], ["culture", "Culture"]] as const;
type Category = (typeof categories)[number][0];

function ExhibitCard({ exhibit, pinned, onOpen }: { exhibit: Exhibit; pinned: boolean; onOpen: (exhibit: Exhibit, trigger: HTMLButtonElement) => void }) {
  const presentation = galleryPresentation[exhibit.id];
  const cardRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof IntersectionObserver === "undefined" || card.getBoundingClientRect().top < window.innerHeight) return;
    card.dataset.reveal = "pending";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      if (card.dataset.reveal === "pending") card.dataset.reveal = "shown";
      observer.disconnect();
    }, { threshold: 0.08 });
    observer.observe(card);
    return () => { observer.disconnect(); delete card.dataset.reveal; };
  }, []);
  return <article ref={cardRef} onFocusCapture={(event) => { delete event.currentTarget.dataset.reveal; }}
    className={`specimen-card relative ${presentation.span} win98-box p-1 group transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg`}>
    <div className="bg-linear-to-r/srgb from-win-title-blue to-[#2a45a6] px-2 py-1 flex items-center justify-between text-white text-xs select-none">
      <div className="flex items-center gap-2 truncate">
        <span className={presentation.badge}>{exhibit.accession}</span>
        <span className="font-tech tracking-wider uppercase font-semibold text-[11px] truncate">{presentation.titleBar}</span>
      </div>
      <button type="button" aria-pressed={pinned} aria-label={`${pinned ? "Unsave" : "Save"} ${exhibit.title}`} onClick={() => togglePin(exhibit.id)}
        className="bookmark-btn relative z-10 win98-btn w-5 h-5 shrink-0 flex items-center justify-center text-amber-600 hover:bg-yellow-100">
        <span className="material-symbols-outlined text-[14px]" aria-hidden="true">{pinned ? "star" : "star_border"}</span>
      </button>
    </div>
    <div className="p-3 bg-[#f5f3f7] flex flex-col gap-3">
      <ExhibitMedia exhibit={exhibit} />
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap gap-x-2 text-on-surface-variant font-mono-retro text-[11px]">
          <span className="text-primary font-bold">{exhibit.category.toUpperCase()}</span><span>•</span>
          <span>{new URL(exhibit.originalUrl!).hostname}</span>
        </div>
        <h2 className="font-display-lg text-xl md:text-2xl font-bold text-on-surface group-hover:text-primary transition-colors leading-snug">{exhibit.title}</h2>
        <p className="font-body-md text-sm text-on-surface-variant leading-relaxed line-clamp-3">{exhibit.summary}</p>
      </div>
      <div className="pt-2 border-t border-[#d8d4e0] flex flex-wrap items-center justify-between gap-2 font-mono-retro text-xs text-on-surface-variant">
        <a href={exhibit.originalUrl} target="_blank" rel="noopener noreferrer" className="relative z-10 win98-btn px-2 py-1 text-primary font-tech font-bold text-xs"
          aria-label={`Visit original website: ${exhibit.title} (opens in a new tab)`}>Visit Original ↗</a>
        <button type="button" aria-label={`Examine ${exhibit.title}`} onClick={(event) => onOpen(exhibit, event.currentTarget)}
          className="examine-button text-primary font-tech font-bold text-xs uppercase flex items-center gap-1">
          <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">Read the story <span className="font-pixel text-base" aria-hidden="true">▶▶</span></span>
        </button>
      </div>
    </div>
  </article>;
}

export function Museum({ statement }: { statement: ReactNode }) {
  const [category, setCategory] = useState<Category>("all");
  const [selected, setSelected] = useState<Exhibit | null>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const { pins } = usePins();
  useEffect(() => {
    if (selected) return;
    trigger.current?.focus({ preventScroll: true });
    trigger.current = null;
  }, [selected]);
  function openExhibit(exhibit: Exhibit, button: HTMLButtonElement) {
    trigger.current = button; markExplored(exhibit.id); setSelected(exhibit);
  }
  return <>
    <main className="w-full pb-12 flex-1">
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col gap-8">
        <MuseumHero>
          <div className="win98-inset p-2 bg-[#eae7ec] flex flex-col md:flex-row items-center justify-between gap-4">
            <div role="group" aria-label="Filter exhibits" className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-tech font-bold uppercase tracking-wider text-on-surface-variant px-1">Filter By:</span>
              {categories.map(([value, label]) => <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}
                className="filter-button win98-btn px-3.5 py-1 text-xs font-tech uppercase tracking-wider font-bold flex items-center gap-1.5 transition-all">
                <span>{label}</span><span className="filter-count font-mono-retro text-[10px] px-1.5 rounded-xs">{filterExhibits(value).length}</span>
              </button>)}
            </div>
            <div className="flex items-center gap-2 px-3 py-1 bg-white border border-[#beb9c7] shadow-inner text-xs font-mono-retro" aria-live="polite">
              <span className="material-symbols-outlined text-[16px] text-amber-500" aria-hidden="true">star</span>
              <span className="font-tech font-bold uppercase">Saved Websites:</span>
              <span className="font-pixel text-lg text-primary font-bold px-1.5 bg-yellow-100 border border-yellow-300">{pins.length}</span>
            </div>
          </div>
        </MuseumHero>
        <section key={category} aria-label="Museum exhibits" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6 items-start">
          {filterExhibits(category).map((exhibit) => <ExhibitCard key={exhibit.id} exhibit={exhibit} pinned={pins.includes(exhibit.id)} onOpen={openExhibit} />)}
        </section>
        {statement}
      </div>
    </main>
    {selected && <ExhibitDialog exhibit={selected} onExplore={(next) => { markExplored(next.id); setSelected(next); }} onDismiss={() => setSelected(null)} />}
  </>;
}
