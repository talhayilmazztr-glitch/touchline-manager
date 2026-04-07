"use client";

import { useQuery } from "@tanstack/react-query";

type Club = {
  id: number;
  name: string;
  money: number;
  fans: number;
  league_position: number | null;
  next_match: string | null;
  weekly_objective: string | null;
};

async function getClub(): Promise<Club> {
  const res = await fetch("/api/clubs");

  if (!res.ok) {
    throw new Error("Kulüp verisi alınamadı");
  }

  return res.json();
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{label}</p>
      <p className="mt-3 text-2xl font-bold text-white">{value}</p>
    </div>
  );
}

export default function DashboardPage() {
  const { data: club, isLoading, isError, error } = useQuery({
    queryKey: ["club"],
    queryFn: getClub,
  });

  if (isLoading) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
        Yükleniyor...
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-3xl border border-red-400/20 bg-red-500/10 p-6 text-white">
        Hata: {(error as Error).message}
      </div>
    );
  }

  if (!club) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-6 text-white">
        Kulüp bulunamadı.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-emerald-400/15 bg-gradient-to-br from-emerald-900/40 to-black/30 p-6">
        <p className="text-xs uppercase tracking-[0.25em] text-emerald-300/70">
          Dashboard
        </p>
        <h1 className="mt-2 text-3xl font-bold text-white">{club.name}</h1>
        <p className="mt-2 text-sm text-zinc-300">
          Touchline Manager kulüp özeti
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Money"
          value={`₺${Number(club.money).toLocaleString("tr-TR")}`}
        />
        <StatCard label="Fans" value={club.fans.toLocaleString("tr-TR")} />
        <StatCard
          label="League Position"
          value={club.league_position?.toString() ?? "-"}
        />
        <StatCard label="Next Match" value={club.next_match ?? "-"} />
      </section>

      <section className="rounded-3xl border border-amber-300/15 bg-amber-300/10 p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-200/70">
          Weekly Objective
        </p>
        <p className="mt-3 text-lg font-semibold text-white">
          {club.weekly_objective ?? "-"}
        </p>
      </section>
    </div>
  );
}
