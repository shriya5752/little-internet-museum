"use client";

import { useEffect, useState, type FormEvent } from "react";
import { categories } from "../catalog";
import { WindowPanel } from "../window-panel";

const draftKey = "little-internet-museum:curiosity-draft";
const empty = { title: "", url: "", category: "internet", reason: "" };
const input = "win98-inset block w-full px-3 py-2 mt-1";

export default function SubmitPage() {
  const [draft, setDraft] = useState(empty);
  const [status, setStatus] = useState("");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(draftKey) ?? "null");
        if (saved && typeof saved === "object" && Object.keys(empty).every((key) =>
          typeof (saved as Record<string, unknown>)[key] === "string")) {
          const fields = saved as typeof empty;
          setDraft({
            ...fields,
            category: categories.some((category) => category === fields.category) ? fields.category : empty.category,
          });
        }
      } catch { /* A missing or unreadable draft leaves the form empty. */ }
      setReady(true);
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      localStorage.setItem(draftKey, JSON.stringify(draft));
      setStatus("Draft saved on this device. It has not been submitted to the museum.");
    } catch {
      setStatus("This browser could not save your draft. Your text is still in the form.");
    }
  }

  return (
    <WindowPanel title="Curiosity Notebook" file="ACCESSION_DRAFT.EXE">
      <p className="mb-4">Keep a website you might want to suggest. This personal notebook saves a draft on this device; it does not send anything to the museum.</p>
      <form onSubmit={save} className="max-w-2xl space-y-4">
        <fieldset disabled={!ready} className="space-y-4">
          <label className="block">Title<input required maxLength={160} className={input} value={draft.title} onChange={(event) => setDraft({ ...draft, title: event.target.value })} /></label>
          <label className="block">URL<input required type="url" maxLength={2000} className={input} value={draft.url} onChange={(event) => setDraft({ ...draft, url: event.target.value })} /></label>
          <label className="block">Category<select className={input} value={draft.category} onChange={(event) => setDraft({ ...draft, category: event.target.value })}>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select></label>
          <label className="block">Why does it deserve a place in the museum?<textarea required maxLength={4000} rows={5} className={input} value={draft.reason} onChange={(event) => setDraft({ ...draft, reason: event.target.value })} /></label>
          <button type="submit" className="win98-btn px-4 py-2 font-tech font-bold">Save local draft</button>
        </fieldset>
        <p role="status">{ready ? status : "Checking for a local draftâ€¦"}</p>
      </form>
    </WindowPanel>
  );
}

