import SideNav from "./SideNav";
import TopBar from "./TopBar";

type AppShellProps = {
  children: React.ReactNode;
};

export default function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(31,122,76,0.22),_transparent_30%),linear-gradient(180deg,_#07110c_0%,_#09150f_30%,_#0b0f0d_100%)] text-zinc-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <aside className="hidden w-72 shrink-0 border-r border-white/10 bg-black/20 lg:block">
          <SideNav />
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar />

          <main className="flex-1 p-4 md:p-6 lg:p-8">
            <div className="tm-panel min-h-[calc(100vh-120px)] rounded-[28px] p-4 md:p-6">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
