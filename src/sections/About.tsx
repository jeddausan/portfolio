import { ArrowLeftRight, Factory, Code2 } from 'lucide-react';
import { profile } from '../content/profile';
import { journey } from '../content/experience';
import { Reveal, SectionHeading } from '../components/Reveal';

export function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="About me"
          title={
            <>
              Where operations <span className="text-gradient">meets</span> technology.
            </>
          }
          lead={profile.tagline}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_1fr]">
          <Reveal className="space-y-5 text-base leading-relaxed text-slate-700 sm:text-[17px] dark:text-slate-300">
            {profile.bio.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="card p-6">
            <div className="flex items-center gap-3 text-sm font-semibold">
              <Factory size={18} className="text-electric-500" aria-hidden />
              Operations
              <ArrowLeftRight size={16} className="text-slate-400" aria-hidden />
              <Code2 size={18} className="text-glow-400" aria-hidden />
              Software
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              I understand actual business operations — and translate operational requirements into software that people on the floor
              actually use.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Areas of experience">
              {profile.focusAreas.map((a) => (
                <li key={a} className="chip">
                  {a}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">Professional journey</h3>
          </Reveal>
          <ol className="relative mt-8 grid gap-4 md:grid-cols-4">
            {journey.map((m, i) => (
              <Reveal as="li" key={m.title} delay={i * 0.08} className="card relative h-full p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-electric-600 dark:text-electric-400">
                      {String(i + 1).padStart(2, '0')} · {m.period}
                    </span>
                    {m.placeholder && <span className="placeholder-tag">Date TBA</span>}
                  </div>
                  <p className="mt-3 font-semibold tracking-tight">{m.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{m.description}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
