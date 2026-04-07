export default function TopBar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-[#09110d]/80 backdrop-blur-xl">
      <div className="flex h-20 items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <div>
          <p className="text-xs uppercase tracking-[0.26em] text-emerald-300/70">
            Football Operations
          </p>
          <h1 className="mt-1 text-lg font-semibold text-white">
            Touchline Manager
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 md:block">
            Training: Balanced
          </div>

          <div className="rounded-2xl border border-amber-300/20 bg-amber-300/10 px-4 py-2 text-sm font-medium text-amber-100">
            Match Day Soon
          </div>
        </div>
      </div>
    </header>
  );
}
