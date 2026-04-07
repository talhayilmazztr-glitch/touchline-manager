"use client";

import { useUIStore } from "../../stores/ui-store";

const tabs = [
  { key: "overview", label: "Overview" },
  { key: "players", label: "Players" },
  { key: "tactics", label: "Tactics" },
  { key: "staff", label: "Staff" },
] as const;

export default function ClubTabs() {
  const selectedClubTab = useUIStore((state) => state.selectedClubTab);
  const setSelectedClubTab = useUIStore((state) => state.setSelectedClubTab);

  return (
    <div className="flex flex-wrap gap-2">
      {tabs.map((tab) => {
        const isActive = selectedClubTab === tab.key;

        return (
          <button
            key={tab.key}
            onClick={() => setSelectedClubTab(tab.key)}
            className={`rounded-xl px-3 py-2 text-sm transition ${
              isActive
                ? "border border-amber-300/20 bg-amber-300/10 text-white"
                : "border border-white/10 bg-white/5 text-zinc-300 hover:bg-white/10"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}