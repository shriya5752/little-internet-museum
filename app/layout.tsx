import { exhibits } from "./exhibits";
import type { Metadata } from "next";
import "./globals.css";
import { MuseumFooter, SystemHeader } from "./museum-chrome";

export const metadata: Metadata = {
  title: `The Little Internet Museum — ${exhibits.length} Good Detours`,
  description: "Handpicked websites worth exploring. Discover playful tools, visual stories, and unexpected corners of the web, then save your favorites.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-[#ebe7ee] bg-[radial-gradient(#cfc9d6_1.2px,transparent_1.2px)] [background-size:20px_20px] font-body-md text-on-surface antialiased selection:bg-primary selection:text-white">
        <SystemHeader />
        {children}
        <MuseumFooter />
      </body>
    </html>
  );
}
