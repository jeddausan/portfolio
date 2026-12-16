import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectCategories, visibleProjects } from '../content/projects';
import type { Project } from '../content/types';
import { ProjectArt } from '../components/ProjectArt';
import { SectionHeading } from '../components/Reveal';
import { cn } from '../lib/utils';

export function categoryStyle(c: Project['category']) {
  return {
    Professional: 'bg-electric-500/10 text-electric-700 ring-electric-500/25 dark:text-electric-300',
    Personal: 'bg-violet-500/10 text-violet-700 ring-violet-500/25 dark:text-violet-300',
    Experimental: 'bg-emerald-500/10 text-emerald-700 ring-emerald-500/25 dark:text-emerald-300',
    Conceptual: 'bg-amber-500/10 text-amber-700 ring-amber-500/25 dark:text-amber-300',
  }[c];
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/projects/${project.slug}`}
      className="card group flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1 hover:border-electric-500/40 hover:shadow-[0_20px_50px_-20px_rgba(47,107,255,0.35)]"
    >
      <div className="aspect-[16/10] overflow-hidden border-b border-slate-200/80 dark:border-white/[0.06]">
        <div className="h-full w-full transition duration-500 group-hover:scale-[1.03]">
          <ProjectArt project={project} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className={cn('rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1', categoryStyle(project.category))}>
            {project.category}
          </span>
          <span className="text-xs text-slate-500 dark:text-slate-400">{project.status}</span>
        </div>
        <h3 className="mt-3 text-lg font-semibold tracking-tight">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, 4).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
        </ul>
        <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-electric-600 dark:text-electric-400">
          View details
          <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </span>
      </div>
    </Link>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<string>('All');
  const list = useMemo(
    () => (filter === 'All' ? visibleProjects : visibleProjects.filter((p) => p.category === filter)),
    [filter],
  );

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading
          eyebrow="Featured projects"
          title="Systems built for real operations."
          lead="From manufacturing and warehouse systems to personal digital products. Employer projects are described at a high level only — no proprietary code, data or screenshots."
        />

        <div role="group" aria-label="Filter projects by category" className="mt-10 flex flex-wrap gap-2">
          {projectCategories.map((c) => {
            const count = c === 'All' ? visibleProjects.length : visibleProjects.filter((p) => p.category === c).length;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={filter === c}
                onClick={() => setFilter(c)}
                className={cn(
                  'inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition',
                  filter === c
                    ? 'border-transparent bg-slate-900 text-white dark:bg-white dark:text-ink-900'
                    : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-white/10 dark:text-slate-400 dark:hover:text-white',
                )}
              >
                {c}
                <span className="text-xs opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <motion.li
                layout
                key={p.slug}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard project={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
