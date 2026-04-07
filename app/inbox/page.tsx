export default function InboxPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-900/40 to-black/30 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300/70">
          Inbox
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">Messages</h1>
        <p className="mt-2 text-sm text-zinc-300">
          Gelen kutusu için başlangıç alanı.
        </p>
      </section>

      <section className="space-y-3">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Board expects a strong start.</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Scout found a promising winger.</div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-white">Captain wants balanced training.</div>
      </section>
    </div>
  );
}
