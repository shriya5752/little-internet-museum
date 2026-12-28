"use client";


import { useState } from "react";
import type { Exhibit } from "./exhibits";
import { togglePin, usePins } from "./visitor-state";

const action = "win98-btn inline-block px-3 py-2 text-sm font-tech font-bold";
export function ExhibitActions({ exhibit, showTrail = true }: { exhibit: Exhibit; showTrail?: boolean }) {
  const { pins, ready } = usePins();
  const [feedback, setFeedback] = useState("");
  const [copyUrl, setCopyUrl] = useState("");
  async function share() {
    const url = new URL("/exhibits/" + exhibit.slug, window.location.origin).href;
    try {
      if (navigator.share) await navigator.share({ title: exhibit.title, url });
      else {
        await navigator.clipboard.writeText(url);
        setFeedback("Exhibit link copied.");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      setCopyUrl(url);
      setFeedback("Select and copy the exhibit link below.");
    }
  }
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-2">
        {exhibit.originalUrl && <a className={action + " bg-cyber-yellow"} href={exhibit.originalUrl} target="_blank" rel="noopener noreferrer">Visit Original ↗ <span className="sr-only">(opens a new tab)</span></a>}
        <button type="button" disabled={!ready} className={action} aria-pressed={pins.includes(exhibit.id)}
          onClick={() => { togglePin(exhibit.id); setFeedback(pins.includes(exhibit.id) ? "Removed from saved artifacts." : "Saved on this device."); }}>
          {pins.includes(exhibit.id) ? "Unsave" : "Save"}
        </button>
        <button type="button" className={action} onClick={share}>Share</button>
        {showTrail && <a className={action} href={"/rabbit-hole?start=" + exhibit.slug}>Follow the Trail</a>}
      </div>
      <p role="status" className="text-xs font-tech">{feedback}</p>
      {copyUrl && <input aria-label="Exhibit link" readOnly value={copyUrl} onFocus={(event) => event.currentTarget.select()} className="win98-inset w-full p-2 text-xs" />}
    </div>
  );
}


