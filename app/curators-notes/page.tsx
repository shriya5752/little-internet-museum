import Link from "next/link";
import { WindowPanel } from "../window-panel";

export default function CuratorsNotes() {
  return (
    <WindowPanel title="About the Museum" file="ABOUT.TXT">
      <div id="manifesto" className="max-w-3xl space-y-5 leading-relaxed scroll-mt-40">
        <p className="font-display-lg text-2xl">The internet is still pretty amazing.</p>
        <p>I went down a rabbit hole looking for cool websites. One link led to another, and I kept finding things I wanted to show someone.</p>
        <p>Some were useful. Some were weird. Some just made me think, &ldquo;Wait, someone built this?&rdquo;</p>
        <p>So I made this little collection to keep them in one place and share them with you. That&apos;s really all this museum is: a bunch of websites I think are worth a visit.</p>
        <p>Have a look around. Save a favorite, follow a few links, and see where you end up. Hope you find something you didn&apos;t know you were looking for.</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <Link href="/" className="win98-btn px-4 py-2 font-tech text-sm text-primary">Browse the collection</Link>
          <Link href="/rabbit-hole" className="win98-btn px-4 py-2 bg-cyber-yellow font-tech text-sm">Take me somewhere strange</Link>
        </div>
      </div>
    </WindowPanel>
  );
}

