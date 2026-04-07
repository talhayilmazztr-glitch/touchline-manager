"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Dashboard", icon: "◉" },
  { href: "/squad", label: "Squad", icon: "▲" },
  { href: "/matches", label: "Matches", icon: "◆" },
  { href: "/finance", label: "Finance", icon: "■" },
  { href: "/inbox", label: "Inbox", icon: "✦" },
];

export default function SideNav() {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col p-5">
      <div className="rounded-3xl border border-amber-300/15 bg-gradient-to-br from-emerald-900/60 to-black/40 p-5">
        <p className="text-xs uppercase tracking-[0.28em] text-amber-200/70">
          Touchline Manager
        </p>
        <h2 className="mt-3 text-2xl font-bold tracking-tight text-white">
          Club HQ
        </h2>
        <p className="mt-2 text-sm text-zinc-300">
          Modern football manager shell
        </p>

        <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-4">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
            Active Club
          </p>
          <p className="mt-2 text-lg font-semibold text-white">
            Ankara Falcons
          </p>
          <p className="text-sm text-emerald-300/80">Season 1 • Week 1</p>
        </div>
      </div>

      <nav className="mt-6 space-y-2">
        {navItems.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={[
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                isActive
                  ? "border border-amber-300/20 bg-amber-300/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
                  : "border border-transparent text-zinc-300 hover:border-white/10 hover:bg-white/5 hover:text-white",
              ].join(" ")}
            >
              <span className="text-amber-300/80">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-3xl border border-white/10 bg-black/20 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">
          Board Note
        </p>
        <p className="mt-2 text-sm text-zinc-300">
          Build the squad. Protect the budget. Win the week.
        </p>
      </div>
    </div>
  );
}
