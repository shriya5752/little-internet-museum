import Link from "next/link";
import { exhibits, type Exhibit } from "./exhibits";
import { ExhibitActions } from "./exhibit-actions";
import { ExhibitMedia } from "./exhibit-media";

export function ExhibitDetails({ exhibit, onExplore }: { exhibit: Exhibit; onExplore?: (next: Exhibit) => void }) {
  return (
    <div className="space-y-5 min-w-0">
      {exhibit.permanent && <p className="win98-inset bg-yellow-50 p-3 text-sm">Original Stitch exhibit. Its narrative and illustration are preserved, but historical claims and source attribution remain unverified.</p>}
      <div className="max-w-3xl"><ExhibitMedia exhibit={exhibit} /></div>
      <div className="font-mono-retro text-xs text-primary">{exhibit.accession} · {exhibit.detailCategory}</div>
      <h2 id="modalTitle" className="font-display-lg font-bold text-2xl md:text-3xl">{exhibit.detailTitle}</h2>
      <p className="text-lg">{exhibit.summary}</p>
      <ExhibitActions key={exhibit.id} exhibit={exhibit} />
      <div className="grid gap-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section className="space-y-3">
          <h3 className="font-tech font-bold">What it is</h3>
          {exhibit.paragraphs.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed">{paragraph}</p>)}
          <h3 className="font-tech font-bold">Why it matters</h3>
          <p className="text-sm leading-relaxed">{exhibit.curatorNote}</p>
          <div className="win98-inset p-3 bg-yellow-50">
            <h3 className="font-tech font-bold">Try this</h3>
            <p className="text-sm mt-2">{exhibit.mission}</p>
          </div>
        </section>
        <aside className="win98-box p-3 text-sm space-y-3 self-start">
          <h3 className="bg-win-title-blue text-white font-tech px-2 py-1">Source & access</h3>
          {exhibit.creator && <p>By {exhibit.creator.name}</p>}
          <p>{exhibit.availability === "unverified" ? "Editorial review pending" : exhibit.availability === "limited" ? "Access may be limited" : "Destination reachable"}</p>
          {exhibit.verifiedOn && <p className="text-xs">Destination checked {exhibit.verifiedOn}. {exhibit.accessNote}</p>}
          {!exhibit.verifiedOn && <p className="text-xs">{exhibit.accessNote}</p>}
          <p className="text-xs break-words">{exhibit.source}</p>
          <ul className="space-y-2 text-xs">
            {exhibit.references.map(({ title, url }) => <li key={url}><a className="text-primary underline" href={url} target="_blank" rel="noopener noreferrer">{title} ↗<span className="sr-only"> (new tab)</span></a></li>)}
          </ul>
          <p className="text-xs">{exhibit.artwork.credit}</p>
        </aside>
      </div>
      <section className="space-y-3">
        <h3 className="font-tech font-bold">Keep exploring</h3>
        {exhibit.related.map(({ id, reason }) => {
          const related = exhibits.find((item) => item.id === id);
          if (!related) return null;
          return <div key={id} className="win98-inset bg-white p-3">
            {onExplore ? <button type="button" className="text-primary underline text-left font-tech font-bold" onClick={() => onExplore(related)}>{related.title}</button>
              : <Link href={"/exhibits/" + related.slug} className="text-primary underline font-tech font-bold">{related.title}</Link>}
            <p className="text-sm mt-1">{reason}</p>
          </div>;
        })}
        <Link href="/" className="inline-block text-primary underline">Return to Museum</Link>
      </section>
    </div>
  );
}

