"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ExhibitActions } from "../exhibit-actions";
import { rooms } from "../exhibits";
import { connections, surpriseExhibit } from "../catalog";
import { exhibits, type Exhibit } from "../exhibits";
import { ExhibitDialog } from "../exhibit-dialog";
import { ExhibitMedia } from "../exhibit-media";
import { markExplored } from "../visitor-state";
import { WindowPanel } from "../window-panel";

const button = "win98-btn px-3 py-2 font-tech font-bold text-sm";

export default function RabbitHolePage() {
  const [trail, setTrail] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const [details, setDetails] = useState(false);
  const readButton = useRef<HTMLButtonElement>(null);
  const started = useRef(false);
  const [ready, setReady] = useState(false);
  const current = exhibits.find(({ id }) => id === trail[index]);
  const visited = [...new Set(trail)];
  const connection = current ? connections[current.id] : undefined;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (started.current) return;
      started.current = true;
      const start = new URLSearchParams(location.search).get("start");
      const requested = exhibits.find((item) => item.slug === start);
      let history: string[] = [];
      let cursor = 0;
      try {
        const stored = JSON.parse(sessionStorage.getItem("little-internet-museum:journey") ?? "null");
        if (stored && Array.isArray(stored.trail)) {
          history = stored.trail.filter((id: unknown) => typeof id === "string" && exhibits.some((item) => item.id === id));
          cursor = Number.isInteger(stored.index) ? Math.max(0, Math.min(stored.index, history.length - 1)) : 0;
        }
      } catch { /* Start a new journey when browser storage is unavailable. */ }
      if (requested || !history.length) {
        const first = requested ?? surpriseExhibit();
        if (history[history.length - 1] !== first.id) history = [...history, first.id];
        cursor = history.length - 1;
      }
      if (start) window.history.replaceState(window.history.state, "", "/rabbit-hole");
      markExplored(history[cursor]);
      setTrail(history);
      setIndex(cursor);
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      sessionStorage.setItem("little-internet-museum:journey", JSON.stringify({ trail, index }));
    } catch { /* The journey remains usable in memory. */ }
  }, [trail, index, ready]);

  function travel(exhibit: Exhibit) {
    markExplored(exhibit.id);
    if (exhibit.id === current?.id) return;
    setIndex(trail.length);
    setTrail([...trail, exhibit.id]);
  }

  function revisit(position: number) {
    setIndex(position);
  }

  return (
    <WindowPanel title="Discovery Trail" file="DISCOVERY_SESSION.EXE">
      <Link href="/" className="inline-block text-primary underline mb-5">← Return to Museum</Link>
      {!current ? <p role="status">Choosing your first discovery…</p> : (
        <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          <section key={current.id} className="discovery-step win98-inset p-3 bg-white space-y-3" aria-label="Current discovery">
            <p className="font-mono-retro text-xs text-primary">{current.accession} · {current.category}</p>
            <h2 className="font-display-lg text-2xl font-bold">{current.title}</h2>
            <div className="max-w-lg"><ExhibitMedia exhibit={current} /></div>
            <p>{current.summary}</p>
            <div className="win98-inset p-3 bg-yellow-50"><h3 className="font-tech font-bold">Try this</h3><p>{current.mission}</p></div>
            <ExhibitActions key={current.id} exhibit={current} showTrail={false} />
            <p className="text-sm text-on-surface-variant">{connection?.reason}</p>
            <div className="flex flex-wrap gap-2">
              <button className={button} type="button" onClick={() => {
                const next = exhibits.find(({ id }) => id === connection?.id);
                if (next && next.id !== current.id) travel(next);
              }}>Follow connection</button>
              <button className={button + " bg-cyber-yellow"} type="button" onClick={() => travel(surpriseExhibit(current.id, visited))}>Surprise Me</button>
              <button ref={readButton} className={button} type="button" onClick={() => setDetails(true)}>Examine Artifact</button>

            </div>
          </section>
          <aside className="win98-box self-start p-3">
            <h2 className="bg-win-title-blue text-white font-tech font-bold px-2 py-1">Journey Trail</h2>
            <p role="status" className="font-mono-retro text-sm my-3">{visited.length} discoveries on your trail. Explore as much or as little as you like.</p>
            <ul className="space-y-2 text-xs">
              {rooms.filter((room) => room.id !== "permanent").map((room) => {
                const total = exhibits.filter((item) => item.room === room.id).length;
                const seen = exhibits.filter((item) => item.room === room.id && visited.includes(item.id)).length;
                return <li key={room.id}><span>{room.title} · {seen}/{total}{seen === total && " · Room explored!"}</span>
                  <progress className="block w-full accent-primary" aria-label={room.title} value={seen} max={total} /></li>;
              })}
            </ul>
            <ol className="mt-3 space-y-1 list-decimal pl-6">
              {trail.map((id, position) => <li key={position}>
                <button type="button" aria-current={position === index ? "step" : undefined}
                  className="text-left underline aria-[current=step]:font-bold aria-[current=step]:text-primary"
                  onClick={() => revisit(position)}>{exhibits.find((item) => item.id === id)?.title}</button>
              </li>)}
            </ol>
          </aside>
          {details && <ExhibitDialog exhibit={current} onExplore={travel} onDismiss={() => {
            setDetails(false);
            requestAnimationFrame(() => readButton.current?.focus({ preventScroll: true }));
          }} />}
        </div>
      )}
    </WindowPanel>
  );
}

