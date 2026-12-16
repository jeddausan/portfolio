import { ArrowUp } from 'lucide-react';
import { profile } from '../content/profile';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  return (
    <footer className="border-t border-slate-200 py-10 dark:border-white/[0.06]">
      <div className="container-x flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold tracking-tight">{profile.name}</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{profile.tagline}</p>
          <p className="mt-3 text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <SocialLinks />
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="grid h-10 w-10 place-items-center rounded-full bg-slate-900 text-white transition hover:bg-electric-500 dark:bg-white dark:text-ink-900 dark:hover:bg-electric-400"
          >
            <ArrowUp size={17} aria-hidden />
          </button>
        </div>
      </div>
    </footer>
  );
}
