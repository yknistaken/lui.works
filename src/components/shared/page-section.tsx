type PageSectionProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageSection({ eyebrow, title, description }: PageSectionProps) {
  return (
    <div className="space-y-3">
      <div className="text-xs font-medium tracking-[0.2em] uppercase text-slate-400">
        {eyebrow}
      </div>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold tracking-tight text-slate-950">{title}</h2>
        <p className="max-w-2xl text-sm leading-6 text-slate-500">{description}</p>
      </div>
    </div>
  );
}
