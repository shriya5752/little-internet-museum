import Image from "next/image";
import type { Exhibit } from "./exhibits";

export function ExhibitMedia({ exhibit }: { exhibit: Exhibit }) {
  const { preview, unavailableReason } = exhibit.artwork;
  const domain = exhibit.originalUrl ? new URL(exhibit.originalUrl).hostname : exhibit.title;
  return (
    <figure className="website-preview win98-inset min-w-0 overflow-hidden bg-[#e8e5ed]">
      <div className="flex items-center gap-2 border-b border-[#bcb9c5] px-2 py-1.5 font-mono-retro text-[10px] text-[#383348]">
        <span aria-hidden="true" className="shrink-0 text-primary">WWW</span>
        <span className="min-w-0 flex-1 truncate bg-white px-2 py-0.5 border border-[#bcb9c5]">{domain}</span>
        <span className="shrink-0">{preview ? "SNAPSHOT" : "WEB LINK"}</span>
      </div>
      {preview ? (
        <Image src={preview.src} alt={preview.alt} width={preview.width} height={preview.height}
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 760px"
          className="block aspect-[8/5] w-full object-contain bg-white" />
      ) : (
        <div className="aspect-[8/5] flex flex-col items-center justify-center gap-3 bg-[#f8f6fa] px-5 text-center">
          <span aria-hidden="true" className="font-pixel text-5xl text-[#777181]">[www]</span>
          <span className="font-tech font-bold text-lg break-all text-primary">{domain}</span>
          <span className="bg-cyber-yellow px-2 py-1 font-mono-retro text-[11px] text-black">PREVIEW UNAVAILABLE</span>
          <p className="max-w-xs text-xs leading-relaxed text-on-surface-variant">{unavailableReason ?? "Explore this website using Visit Original below."}</p>
        </div>
      )}
      <figcaption className="border-t border-[#bcb9c5] px-2 py-1.5 text-[10px] leading-relaxed text-on-surface-variant">
        {preview && <span className="block font-mono-retro">{preview.providedByUser ? "Supplied reference preview" : `Website screenshot · ${preview.capturedOn}`}</span>}
        <span>{preview ? exhibit.artwork.credit : `Website: ${exhibit.creator?.name ?? exhibit.title}`}</span>
      </figcaption>
    </figure>
  );
}
