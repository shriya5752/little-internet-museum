/* Native menu links avoid popover/router cancellation and work before hydration. */
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { destinations } from "./catalog";
import { exhibits } from "./exhibits";
import { usePins, useExplored } from "./visitor-state";

export function SystemHeader() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (event: PointerEvent) => { if (event.target instanceof Node && !menuRef.current?.contains(event.target) && menuRef.current) menuRef.current.open = false; };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  const { pins, ready } = usePins();
  const explored = useExplored();
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString());
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <header className="sticky top-0 w-full z-50 bg-[#e4e1e8] border-b-2 border-[#5a5766] shadow-[0_2px_0px_#ffffff_inset,0_3px_6px_rgba(0,0,0,0.12)]">
      <div className="bg-[#000078] text-white px-3 py-1 flex flex-wrap justify-between gap-x-4 font-mono-retro text-[11px]" aria-label="Local museum status">
        <span>Local time {time || "—"}</span>
        <span>{exhibits.length} exhibits · {explored.length} explored this session · {ready ? pins.length : "—"} saved</span>
      </div>
      <div className="min-h-16 py-2 xl:py-0 w-full px-3 md:px-8 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0 xl:shrink-0">
          <div className="w-9 h-9 shrink-0 win98-box flex items-center justify-center p-1 bg-white hover:rotate-6 transition-transform">
            <span className="museum-emblem" aria-hidden="true" />
          </div>
          <div className="min-w-0 flex flex-col justify-center">
            <Link className="font-display-lg text-base sm:text-lg md:text-xl xl:whitespace-nowrap font-bold text-on-surface tracking-tight leading-tight hover:text-primary transition-colors flex items-center gap-1.5" href="/">
              <span>The Little Internet Museum</span>
              <span className="shrink-0 text-[10px] px-1 py-0.2 bg-cyber-yellow text-black font-mono-retro font-bold border border-black/40 rotate-2">v2.0</span>
            </Link>
            <div className="flex items-center gap-2 mt-1 text-on-surface-variant font-pixel text-sm tracking-wider whitespace-nowrap">
              <span className="shrink-0 text-[#0024d6] font-bold">EXPLORE THE WEB</span>
              <span className="hidden sm:inline opacity-50">✦</span>
              <span className="hidden sm:inline">ONE GOOD LINK AT A TIME</span>
            </div>
          </div>
        </div>
        <nav className="hidden xl:flex items-center gap-2 py-2" aria-label="Museum">
          {destinations.filter(({ href }) => href !== "/rabbit-hole" && href !== "/submit").map(({ href, label, icon }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}
              className="win98-btn px-3 py-1.5 text-xs font-tech uppercase flex items-center gap-1.5 aria-[current=page]:text-primary aria-[current=page]:font-bold">
              <span className="material-symbols-outlined text-[15px]" aria-hidden="true">{icon}</span>
              {label}{href === "/saved" && <span className="bg-win-title-blue text-white px-1">{ready ? pins.length : "—"}</span>}
            </Link>
          ))}
        </nav>
        <details ref={menuRef} className="mobile-menu relative xl:hidden shrink-0" onKeyDown={(event) => { if (event.key === "Escape") { event.currentTarget.open = false; event.currentTarget.querySelector("summary")?.focus(); } }}>
          <summary className="win98-btn cursor-pointer px-3 py-1 font-tech text-sm">Menu</summary>
          <nav aria-label="Mobile museum" className="absolute right-0 top-full z-10 win98-box w-52 p-2 flex flex-col gap-1">
            {destinations.filter(({ href }) => href !== "/rabbit-hole" && href !== "/submit").map(({ href, label }) => (
              <a key={href} href={href} aria-current={pathname === href ? "page" : undefined}
                className="px-2 py-2 hover:bg-white focus-visible:bg-white aria-[current=page]:font-bold aria-[current=page]:text-primary">{label}</a>
            ))}
          <div className="border-t border-[#aaa] mt-2 pt-2 text-xs text-on-surface-variant">Exploration tools</div>
            <a className="px-2 py-2 hover:bg-white" href="/rabbit-hole">Start a discovery trail</a>
            <a className="px-2 py-2 hover:bg-white" href="/submit">Notebook (local drafts)</a>
          </nav>
        </details>
      </div>
      <div className="w-full bg-[#ffea00] border-t border-b border-black/30 overflow-hidden py-0.5 text-black font-mono-retro text-[11px] font-bold flex items-center">
        <div className="px-3 shrink-0 bg-black text-white font-pixel text-sm uppercase tracking-widest flex items-center gap-1">
          <span>⚠ TICKER</span>
        </div>
        <div className="relative overflow-hidden w-full whitespace-nowrap flex">
          <div className="animate-marquee flex items-center gap-10">
            <span>{exhibits.length} HANDPICKED WEBSITES WORTH YOUR TIME</span>
            <span>✦</span>
            <span>SAVE A DISCOVERY TO COME BACK LATER</span>
            <span>✦</span>
            <span>OPEN AN EXHIBIT WINDOW TO EXPLORE THE COLLECTION</span>
            <span>✦</span>
            <span>FOLLOW A TRAIL OR CHOOSE YOUR OWN DETOUR</span>
            <span>✦</span>
            <span>ORIGINAL WEBSITES OPEN IN A NEW TAB</span>
            <span>✦</span>
            <span>{exhibits.length} HANDPICKED WEBSITES WORTH YOUR TIME</span>
            <span>✦</span>
            <span>SAVE A DISCOVERY TO COME BACK LATER</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export function MuseumHero({ children }: { children: ReactNode }) {
  return (
    <section id="exhibitions" className="app-window win98-box p-1 rounded-sm mt-4">
      <div className="bg-linear-to-r/srgb from-win-title-blue via-win-title-cyan to-win-title-blue px-2.5 py-1.5 flex items-center justify-between text-white select-none">
        <div className="flex min-w-0 items-center gap-2">
          <span className="material-symbols-outlined shrink-0 text-[17px] text-cyber-yellow">public</span>
          <span className="font-tech text-xs tracking-wider uppercase font-bold drop-shadow-sm truncate">
            C:\MUSEUM\GALLERY_OF_DIGITAL_ODDITIES.EXE — [REAL_WEB_DISCOVERIES]
          </span>
        </div>
      </div>
      <div className="p-6 md:p-8 xl:pb-[22px] bg-[#f8f6fa] border border-[#beb9c7] flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b-2 border-dashed border-[#cfcad8] text-xs font-mono-retro">
          <div className="flex flex-wrap items-center gap-2 text-on-surface-variant">
            <span className="px-2 py-0.5 bg-[#e4e1e8] border border-[#a8a3b5] font-bold text-primary">THE COLLECTION</span>
            <span>&gt; HANDPICKED</span>
            <span>&gt; OPEN_WEB</span>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-pixel text-base text-[#000078]">{exhibits.length} PLACES TO EXPLORE</span>
            <span className="px-2 py-0.5 bg-cyber-pink text-white font-tech text-[10px] font-bold uppercase rounded-xs">
              REAL WEBSITES
            </span>
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="inline-flex items-center gap-2 self-start px-2 py-1 bg-cyber-yellow border border-black/40 text-black font-tech text-xs font-bold uppercase tracking-wider shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
              <span className="material-symbols-outlined text-[16px] animate-bounce">rocket_launch</span>
              <span>The Web Worth Exploring</span>
            </div>
            <h1 className="font-display-lg text-4xl sm:text-5xl md:text-6xl text-on-surface tracking-tight leading-[1.05]">
              A museum of things worth getting <span className="italic text-primary font-normal underline decoration-wavy decoration-cyber-pink underline-offset-4">lost</span> in.
            </h1>
            <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl leading-relaxed">
              Tune into another city. Borrow a window view. Explore a tree of life. A small collection of distinctive websites, each with a reason to visit and a small mission to try.
            </p>
          </div>
          <div className="lg:col-span-4 win98-box p-3 bg-[#e8e4ed]">
            <div className="bg-win-title-blue text-white px-2 py-1 text-xs font-tech font-bold">RABBIT_HOLE.EXE</div>
            <div className="win98-inset p-4 mt-2 bg-white">
              <p className="text-sm mb-3">Find a real place to explore, then follow a connection somewhere unexpected.</p>
              <Link href="/rabbit-hole" className="win98-btn inline-block px-3 py-2 bg-cyber-yellow font-tech font-bold text-sm">Take Me Somewhere Strange</Link>
            </div>
          </div>
        </div>
        {children}
      </div>
    </section>
  );
}

export function CuratorialStatement({ showLink = true }: { showLink?: boolean }) {
  return (
    <section className="app-window win98-box p-1 rounded-sm mt-4">
      <div className="bg-linear-to-r/srgb from-win-title-blue to-[#334ea9] px-2 py-1 flex items-center justify-between text-white text-xs select-none">
        <div className="flex min-w-0 items-center gap-2">
          <span className="material-symbols-outlined shrink-0 text-[16px] text-cyber-yellow">history_edu</span>
          <span className="font-tech text-xs tracking-wider uppercase font-bold truncate">
            README.TXT — HOW THIS STARTED
          </span>
        </div>
      </div>
      <div className="p-6 md:p-8 xl:pb-[14px] bg-[#faf9fc] grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-3">
          <div className="flex items-center gap-2 font-mono-retro text-xs text-primary font-bold">
            <span className="w-2 h-2 bg-primary"></span>
            <span>A LITTLE BACKSTORY</span>
          </div>
          <h3 className="font-display-lg text-2xl sm:text-3xl md:text-4xl text-on-surface font-bold leading-tight">
            One link led to another.
          </h3>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            I went down a rabbit hole looking for cool websites and kept finding things I wanted to share. This is a little collection of my favorites.
          </p>
          {showLink && <Link href="/curators-notes#manifesto" className="win98-btn self-start px-4 py-2 font-tech font-bold text-xs uppercase text-primary">Why this collection exists</Link>}
        </div>
        <p className="text-sm text-on-surface-variant lg:col-span-6">Some are useful. Some are weird. All of them gave me a reason to stop and click around. Hope you find something good here too.</p>
      </div>
    </section>
  );
}

export function MuseumFooter() {
  return (
    <footer className="w-full bg-[#dedae3] border-t-2 border-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 grid gap-6 md:grid-cols-3">
        <div>
          <p className="font-display-lg text-lg font-bold">The Little Internet Museum</p>
          <p className="text-sm mt-2">A small, independent collection of useful, playful, and unexpected corners of the web. Explore deliberately. Leave with a good link.</p>
        </div>
        <nav aria-label="Archival registers">
          <p className="font-tech text-xs uppercase font-bold text-win-title-blue mb-2">Archival Registers</p>
          <ul className="grid grid-cols-2 gap-2 text-sm">
            {destinations.map(({ href, label }) => <li key={href}><Link className="underline hover:text-primary" href={href}>{label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <p className="font-tech text-xs uppercase font-bold text-win-title-blue mb-2">Your next detour</p>
          <p className="text-sm">Choose a discovery trail for a surprise, or save a site for another day.</p><Link className="win98-btn inline-block px-3 py-2 mt-3 text-sm text-primary" href="/rabbit-hole">Start exploring</Link>
        </div>
      </div>
    </footer>
  );
}
