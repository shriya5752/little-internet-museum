import Link from "next/link";
import { WindowPanel } from "./window-panel";
export default function NotFound() {
  return <WindowPanel title="This exhibit couldn’t be found" file="FILE_NOT_FOUND.EXE">
    <p>The link may be incomplete or refer to an exhibit outside this collection.</p>
    <div className="flex flex-wrap gap-3 mt-5">
      <Link href="/archive" className="win98-btn px-3 py-2">Search the Archive</Link>
      <Link href="/" className="win98-btn px-3 py-2">Return to Museum</Link>
    </div>
  </WindowPanel>;
}

