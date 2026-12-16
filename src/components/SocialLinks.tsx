import { ArrowUpRight } from 'lucide-react';
import { contact } from '../content/profile';
import { cn } from '../lib/utils';

export function getSocialLinks() {
  const s = contact.socials;
  return [
    s.linkedin && { label: 'LinkedIn', href: s.linkedin },
    s.github && { label: 'GitHub', href: s.github },
    s.facebook && { label: 'Facebook', href: s.facebook },
    s.x && { label: 'X', href: s.x },
  ].filter(Boolean) as { label: string; href: string }[];
}

export function SocialLinks({ className }: { className?: string }) {
  const links = getSocialLinks();
  if (links.length === 0) return null;
  return (
    <ul className={cn('flex flex-wrap items-center gap-2', className)}>
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-10 items-center gap-1 rounded-full border border-slate-200 px-3.5 text-sm font-medium text-slate-700 transition hover:border-electric-500/50 hover:text-electric-600 dark:border-white/10 dark:text-slate-300 dark:hover:text-electric-300"
          >
            {label}
            <ArrowUpRight size={14} aria-hidden />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
