import { approach } from '../content/skills';
import { Reveal, SectionHeading } from '../components/Reveal';

export function Approach() {
  return (
    <section id="approach" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="My approach"
          title="From the warehouse floor to working software."
          lead="A practical process that starts with how the work is really done — and keeps improving after launch."
        />
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {approach.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="card group relative overflow-hidden p-6">
              <span
                aria-hidden
                className="absolute -top-4 -right-1 font-mono text-[5.5rem] leading-none font-bold text-slate-900/[0.04] transition group-hover:text-electric-500/10 dark:text-white/[0.04]"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="relative">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-electric-500 font-mono text-sm font-bold text-white shadow-[0_6px_20px_-6px_rgba(47,107,255,0.8)]">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
