export default function Loading() {
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8" aria-busy="true">
      <section className="win98-box p-1">
        <div className="bg-win-title-blue text-white px-3 py-2 font-tech text-sm">OPENING_WINDOW.EXE</div>
        <p role="status" className="bg-[#f8f6fa] p-6 font-tech">Opening museum window…</p>
      </section>
    </main>
  );
}
