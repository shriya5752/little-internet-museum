import Link from "next/link";
import { exhibits, rooms } from "../exhibits";
import { WindowPanel } from "../window-panel";
import { DiscoveryTile } from "../discovery-tile";
export const metadata = { title: "Themed Rooms | The Little Internet Museum", description: "Choose a room and follow your curiosity." };
export default function RoomsPage() {
  return <WindowPanel title="Choose a room" file="MUSEUM_DIRECTORY.EXE">
    <nav aria-label="Rooms" className="flex flex-wrap gap-2 mb-6">
      {rooms.filter(({ id }) => id !== "permanent").map(({ id, title }) => <a className="win98-btn px-3 py-2 font-tech" key={id} href={"#" + id}>{title}</a>)}
    </nav>
    <div className="space-y-8">{rooms.filter(({ id }) => id !== "permanent").map((room) => <section id={room.id} key={room.id} className="scroll-mt-40 space-y-4">
      <h2 className="font-display-lg text-2xl font-bold">{room.title}</h2>
      <p>{room.description}</p>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{exhibits.filter((item) => item.room === room.id).map((exhibit) => <DiscoveryTile key={exhibit.id} exhibit={exhibit} />)}</div>
    </section>)}</div>
    <Link href="/" className="inline-block mt-8 underline text-primary">Return to Museum</Link>
  </WindowPanel>;
}

