type PanelProps = {
  title: string;
  value: string;
  helper: string;
};

export default function Panel({ title, value, helper }: PanelProps) {
  return (
    <article className="tm-panel rounded-2xl p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">{title}</p>
      <h2 className="mt-3 text-xl font-semibold text-white">{value}</h2>
      <p className="mt-2 text-sm text-zinc-300">{helper}</p>
    </article>
  );
}
