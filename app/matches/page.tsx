export default function MatchesPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-900/40 to-black/30 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300/70">
          Matches
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">Fixture List</h1>
        <p className="mt-2 text-sm text-zinc-300">
          Maç akışı için başlangıç alanı.
        </p>
      </section>

      <section className="space-y-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Week 1 • vs Izmir United</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Week 2 • at Bursa Stars</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Week 3 • vs Capital City FK</div>
      </section>
    </div>
  );
}
