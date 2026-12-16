import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink, Info } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { getProject, visibleProjects } from '../content/projects';
import { ProjectArt } from '../components/ProjectArt';
import { Reveal } from '../components/Reveal';
import { categoryStyle } from '../sections/Projects';
import { usePageMeta } from '../lib/seo';
import { asset, cn } from '../lib/utils';
import NotFound from './NotFound';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);
  usePageMeta({
    title: project?.title,
    description: project?.description,
    path: project ? `/projects/${project.slug}/` : '/',
  });
  if (!project) return <NotFound />;

  const idx = visibleProjects.findIndex((p) => p.slug === project.slug);
  const next = visibleProjects[(idx + 1) % visibleProjects.length];

  return (
    <article className="pt-28 pb-24">
      <div className="container-x">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-950 dark:text-slate-400 dark:hover:text-white"
        >
          <ArrowLeft size={16} aria-hidden /> All projects
        </Link>

        <Reveal className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className={cn('rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1', categoryStyle(project.category))}>
              {project.category}
            </span>
            <span className="chip">{project.status}</span>
          </div>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-slate-600 dark:text-slate-400">{project.description}</p>
        </Reveal>

        <Reveal delay={0.08} className="card mt-10 aspect-[16/8] overflow-hidden">
          <ProjectArt project={project} large />
        </Reveal>

        {project.images.length > 1 && (
          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            {project.images.slice(1).map((src) => (
              <img
                key={src}
                src={asset(src)}
                alt={`${project.title} screenshot`}
                loading="lazy"
                decoding="async"
                className="card aspect-video w-full object-cover"
              />
            ))}
          </div>
        )}

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <Reveal>
            <h2 className="text-xl font-semibold tracking-tight">Features & modules</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-[15px]">
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-electric-500" aria-hidden />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="space-y-5">
            <div className="card p-5">
              <h2 className="text-sm font-semibold tracking-wide text-slate-500 uppercase">Technologies</h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <li key={t} className="chip">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            {project.context && (
              <div className="card flex gap-3 p-5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                <Info size={18} className="mt-0.5 shrink-0 text-electric-500" aria-hidden />
                <p>{project.context}</p>
              </div>
            )}
            {project.links && project.links.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {project.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                    {l.label} <ExternalLink size={15} aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </Reveal>
        </div>

        {next && next.slug !== project.slug && (
          <Link
            to={`/projects/${next.slug}`}
            className="card group mt-16 flex items-center justify-between gap-4 p-6 transition hover:border-electric-500/40"
          >
            <div>
              <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">Next project</p>
              <p className="mt-1 text-lg font-semibold tracking-tight">{next.title}</p>
            </div>
            <ArrowRight className="text-electric-500 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        )}
      </div>
    </article>
  );
}
