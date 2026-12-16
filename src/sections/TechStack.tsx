import { techStack } from '../content/skills';
import { GroupIcon } from '../components/Icon';
import { Reveal, SectionHeading } from '../components/Reveal';

const SHORT: Record<string, string> = {
  'VB.NET': 'VB',
  'C#': 'C#',
  JavaScript: 'JS',
  TypeScript: 'TS',
  HTML5: 'H5',
  CSS3: 'C3',
  'Microsoft SQL Server': 'SQL',
  MySQL: 'My',
  PostgreSQL: 'PG',
  'Visual Studio': 'VS',
  'VS Code': 'VSC',
  'Claude Code': 'CC',
  'Cursor AI': 'CUR',
  GitHub: 'GH',
  'Progressive Web Applications': 'PWA',
  'Responsive Web Applications': 'RWD',
  'Cloud Hosting': 'CLD',
  'API Integrations': 'API',
};

function monogram(name: string) {
  if (SHORT[name]) return SHORT[name];
  const cleaned = name.replace(/[^A-Za-z0-9#. ]/g, '');
  const words = cleaned.split(/\s+/).filter(Boolean);
  if (/^[A-Z0-9#.]{2,6}$/.test(words[0] ?? '')) return words[0].slice(0, 4);
  return words
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function TechStack() {
  return (
    <section id="stack" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Technology stack"
          title="Tools I build with."
          lead="Proven enterprise technologies for business systems, and a modern web toolkit for new products."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {techStack.map((g, i) => (
            <Reveal key={g.title} delay={i * 0.06} className="card p-6">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-electric-500/15 to-glow-400/15 text-electric-600 ring-1 ring-electric-500/20 dark:text-electric-300">
                  <GroupIcon name={g.icon} size={18} />
                </div>
                <div>
                  <h3 className="font-semibold tracking-tight">{g.title}</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{g.description}</p>
                </div>
              </div>
              <ul className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {g.items.map((t) => (
                  <li
                    key={t}
                    className="flex items-center gap-2.5 rounded-xl border border-slate-200/80 bg-white/60 p-2.5 text-[13px] font-medium transition hover:border-electric-500/40 dark:border-white/[0.06] dark:bg-white/[0.02]"
                  >
                    <span
                      aria-hidden
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-900 font-mono text-[10px] font-bold text-white dark:bg-white/10"
                    >
                      {monogram(t)}
                    </span>
                    <span className="leading-tight">{t}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
