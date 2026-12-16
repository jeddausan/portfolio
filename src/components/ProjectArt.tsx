import { Boxes, Clapperboard, Globe, QrCode, ScanBarcode, Utensils } from 'lucide-react';
import type { Project } from '../content/types';
import { asset, cn } from '../lib/utils';

const accents: Record<Project['accent'], string> = {
  blue: 'from-electric-500/30 via-electric-500/5 to-transparent',
  cyan: 'from-glow-400/30 via-glow-400/5 to-transparent',
  violet: 'from-violet-500/30 via-violet-500/5 to-transparent',
  emerald: 'from-emerald-500/30 via-emerald-500/5 to-transparent',
  amber: 'from-amber-500/30 via-amber-500/5 to-transparent',
};
const iconColor: Record<Project['accent'], string> = {
  blue: 'text-electric-500 dark:text-electric-400',
  cyan: 'text-cyan-500 dark:text-glow-400',
  violet: 'text-violet-500 dark:text-violet-400',
  emerald: 'text-emerald-500 dark:text-emerald-400',
  amber: 'text-amber-500 dark:text-amber-400',
};
const icons: Record<string, typeof Boxes> = {
  'enterprise-management-system': QrCode,
  'ems-web-application': Globe,
  'pda-rack-location-management': ScanBarcode,
  bumpbites: Utensils,
  'ai-video-content-generator': Clapperboard,
};

/**
 * Shows the project's first screenshot, or an abstract generated visual when none is provided.
 * The abstract art never depicts real system screens or data.
 */
export function ProjectArt({ project, className, large }: { project: Project; className?: string; large?: boolean }) {
  if (project.images.length > 0) {
    return (
      <img
        src={asset(project.images[0])}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        className={cn('h-full w-full object-cover', className)}
      />
    );
  }
  const Icon = icons[project.slug] ?? Boxes;
  return (
    <div
      role="img"
      aria-label={`${project.title} illustration`}
      className={cn('relative isolate h-full w-full overflow-hidden bg-slate-100 dark:bg-ink-850', className)}
    >
      <div className={cn('absolute inset-0 bg-gradient-to-br', accents[project.accent])} />
      <div className="grid-bg absolute inset-0 opacity-70" />
      {/* abstract "window" */}
      <div className="absolute inset-x-[12%] top-[18%] bottom-[-10%] rounded-t-xl border border-slate-300/70 bg-white/70 shadow-2xl backdrop-blur dark:border-white/10 dark:bg-white/[0.04]">
        <div className="flex gap-1.5 border-b border-slate-200/80 px-3 py-2 dark:border-white/[0.06]">
          <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-white/15" />
          <span className="h-2 w-2 rounded-full bg-slate-300 dark:bg-white/15" />
        </div>
        <div className="grid grid-cols-[1fr_2fr] gap-3 p-3">
          <div className="space-y-2">
            {[70, 55, 80, 45].map((w, i) => (
              <div key={i} className="h-2 rounded bg-slate-200 dark:bg-white/[0.07]" style={{ width: `${w}%` }} />
            ))}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {Array.from({ length: large ? 6 : 3 }).map((_, i) => (
              <div key={i} className="h-8 rounded-md bg-slate-200/80 dark:bg-white/[0.05]" />
            ))}
          </div>
        </div>
      </div>
      <div className="absolute top-4 left-4 grid h-11 w-11 place-items-center rounded-xl border border-white/60 bg-white/80 shadow-lg backdrop-blur dark:border-white/10 dark:bg-ink-800/80">
        <Icon size={20} className={iconColor[project.accent]} aria-hidden />
      </div>
    </div>
  );
}
