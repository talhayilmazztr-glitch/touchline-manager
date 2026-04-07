type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-white/10 pb-4 md:flex-row md:items-end md:justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.28em] text-emerald-300/70">{eyebrow}</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm text-zinc-300">{description}</p>
      </div>

      <span className="w-fit rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
        Season 1 • Week 1
      </span>
    </header>
  );
}
