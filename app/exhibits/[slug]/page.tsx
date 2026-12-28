import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exhibits } from "../../exhibits";
import { ExhibitDetails } from "../../exhibit-details";
import { WindowPanel } from "../../window-panel";
import { RecordVisit } from "../../record-visit";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return exhibits.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const exhibit = exhibits.find((item) => item.slug === slug);
  return { title: exhibit ? exhibit.title + " | The Little Internet Museum" : "Exhibit not found", description: exhibit?.summary };
}
export default async function ExhibitPage({ params }: Props) {
  const { slug } = await params;
  const exhibit = exhibits.find((item) => item.slug === slug);
  if (!exhibit) notFound();
  return <WindowPanel title={exhibit.title} file={exhibit.accession + ".EXE"}>
    <RecordVisit id={exhibit.id} />
    <ExhibitDetails exhibit={exhibit} />
  </WindowPanel>;
}

