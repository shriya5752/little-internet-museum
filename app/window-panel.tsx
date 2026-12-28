import type { ReactNode } from "react";

export function WindowPanel({ title, file, children }: { title: string; file: string; children: ReactNode }) {
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
      <section className="app-window win98-box p-1">
        <div className="bg-linear-to-r/srgb from-win-title-blue via-win-title-cyan to-win-title-blue px-3 py-1.5 text-white font-tech font-bold text-sm">{file}</div>
        <div className="bg-[#f8f6fa] p-4 md:p-8">
          <h1 tabIndex={-1} className="font-display-lg font-bold text-3xl md:text-4xl mb-5">{title}</h1>
          {children}
        </div>
      </section>
    </main>
  );
}

