import { create } from "zustand";

type ActiveMenu = "dashboard" | "squad" | "matches" | "finance" | "inbox";
type ClubTab = "overview" | "players" | "tactics" | "staff";

type UIStore = {
  activeMenu: ActiveMenu;
  selectedClubTab: ClubTab;
  isSidebarOpen: boolean;

  setActiveMenu: (menu: ActiveMenu) => void;
  setSelectedClubTab: (tab: ClubTab) => void;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
};

export const useUIStore = create<UIStore>((set) => ({
  activeMenu: "dashboard",
  selectedClubTab: "overview",
  isSidebarOpen: true,

  setActiveMenu: (menu) => set({ activeMenu: menu }),
  setSelectedClubTab: (tab) => set({ selectedClubTab: tab }),
  toggleSidebar: () =>
    set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (open) => set({ isSidebarOpen: open }),
}));