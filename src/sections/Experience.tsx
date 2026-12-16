import { Briefcase } from 'lucide-react';
import { experience } from '../content/experience';
import { Reveal, SectionHeading } from '../components/Reveal';

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Experience & career journey"
          title="Operations management and IT development, side by side."
          lead="A career built on both sides of the business: running warehouse and inventory operations, and developing the systems that support them."
        />

        <ol className="relative mt-14 space-y-6 before:absolute before:top-2 before:bottom-2 before:left-[19px] before:w-px before:bg-gradient-to-b before:from-electric-500/60 before:via-slate-300 before:to-transparent dark:before:via-white/10">
          {experience.map((e, i) => (
            <Reveal as="li" key={i} delay={i * 0.08} className="relative pl-14">
              <span className="absolute top-1 left-0 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-electric-600 dark:border-white/10 dark:bg-ink-850 dark:text-electric-400">
                <Briefcase size={17} aria-hidden />
              </span>
              <article className={e.placeholder ? 'card border-dashed p-6' : 'card p-6'}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{e.position}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      {e.company}
                      {e.location ? ` · ${e.location}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {e.placeholder && <span className="placeholder-tag">Details to be added</span>}
                    <span className="chip font-mono">{e.period}</span>
                  </div>
                </div>
                {e.responsibilities.length > 0 && (
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 marker:text-electric-500 dark:text-slate-300">
                    {e.responsibilities.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                )}
                {e.achievements.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Achievements</p>
                    <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700 dark:text-slate-300">
                      {e.achievements.map((a) => (
                        <li key={a}>{a}</li>
                      ))}
                    </ul>
                  </div>
                )}
                {e.technologies.length > 0 && (
                  <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                    {e.technologies.map((t) => (
                      <li key={t} className="chip">
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
