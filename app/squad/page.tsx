export default function SquadPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-900/40 to-black/30 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300/70">
          Squad
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">First Team</h1>
        <p className="mt-2 text-sm text-zinc-300">
          Kadro ekranı için başlangıç alanı.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Goalkeepers</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Defenders</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Midfielders & Forwards</div>
      </section>
    </div>
  );
}
