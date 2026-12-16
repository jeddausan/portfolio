import { motion } from 'framer-motion';
import { useState } from 'react';
import { expertise } from '../content/skills';
import { GroupIcon } from '../components/Icon';
import { Reveal, SectionHeading } from '../components/Reveal';
import { cn } from '../lib/utils';

export function Expertise() {
  const [hover, setHover] = useState<number | null>(null);
  return (
    <section id="expertise" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Professional expertise"
          title="Operational depth. Technical range."
          lead="Three areas that work together: knowing how the warehouse runs, building the systems behind it, and shipping with modern tools."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {expertise.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.08}>
              <motion.article
                onHoverStart={() => setHover(i)}
                onHoverEnd={() => setHover(null)}
                whileHover={{ y: -4 }}
                transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                className="card group relative h-full overflow-hidden p-6"
              >
                <div
                  aria-hidden
                  className={cn(
                    'absolute -top-20 -right-20 h-44 w-44 rounded-full blur-3xl transition-opacity duration-500',
                    i === 0 ? 'bg-electric-500/25' : i === 1 ? 'bg-glow-400/25' : 'bg-violet-500/25',
                    hover === i ? 'opacity-100' : 'opacity-40',
                  )}
                />
                <div className="relative">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-electric-500/10 text-electric-600 ring-1 ring-electric-500/20 dark:text-electric-300">
                    <GroupIcon name={g.icon} />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{g.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{g.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {g.items.map((s) => (
                      <li key={s} className="chip transition group-hover:border-electric-500/30">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
