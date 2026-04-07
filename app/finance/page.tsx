export default function FinancePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-900/40 to-black/30 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300/70">
          Finance
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">Club Budget</h1>
        <p className="mt-2 text-sm text-zinc-300">
          Finans ekranı için başlangıç alanı.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Balance</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Wages</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Sponsors</div>
      </section>
    </div>
  );
}
