import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ChevronDown, Mail } from 'lucide-react';
import { profile } from '../content/profile';
import { ResumeButton } from '../components/ResumeButton';
import { asset, scrollToId } from '../lib/utils';

function AnimatedBackground() {
  const reduce = useReducedMotion();
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="grid-bg absolute inset-0" />
      <motion.div
        className="absolute -top-40 left-1/2 h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-electric-500/25 blur-[120px] dark:bg-electric-500/30"
        animate={reduce ? undefined : { scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-40 -right-32 h-[26rem] w-[26rem] rounded-full bg-glow-400/20 blur-[110px]"
        animate={reduce ? undefined : { x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-72 -left-40 h-[22rem] w-[22rem] rounded-full bg-indigo-500/15 blur-[110px]"
        animate={reduce ? undefined : { x: [0, 50, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#f7f8fa] dark:to-ink-900" />
    </div>
  );
}

const fade = (delay: number) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
});

export function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center pt-24 pb-16">
      <AnimatedBackground />
      <div className="container-x">
        <div className="grid items-center gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {profile.availability.show && (
              <motion.div {...fade(0)} className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/[0.07] px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {profile.availability.label}
              </motion.div>
            )}
            <motion.p {...fade(0.05)} className="text-lg font-medium text-slate-600 sm:text-xl dark:text-slate-300">
              {profile.hero.greeting}
            </motion.p>
            <motion.h1
              {...fade(0.12)}
              className="mt-3 text-[2.6rem] leading-[1.05] font-semibold tracking-[-0.035em] text-balance sm:text-6xl lg:text-[4.1rem]"
            >
              Building Better Systems Through <span className="text-gradient">Technology, Operations</span> &amp; Innovation.
            </motion.h1>
            <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-slate-600 sm:text-lg dark:text-slate-400">
              {profile.hero.description}
            </motion.p>
            <motion.div {...fade(0.28)} className="mt-9 flex flex-wrap gap-3">
              <a
                href="#projects"
                onClick={(e) => scrollToId('projects') && e.preventDefault()}
                className="btn btn-primary"
              >
                View My Projects <ArrowRight size={16} aria-hidden />
              </a>
              <ResumeButton />
              <a
                href="#contact"
                onClick={(e) => scrollToId('contact') && e.preventDefault()}
                className="btn btn-ghost"
              >
                <Mail size={16} aria-hidden /> Contact Me
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto hidden w-full max-w-sm lg:block"
          >
            <IdentityCard />
          </motion.div>
        </div>
      </div>

      <a
        href="#about"
        onClick={(e) => scrollToId('about') && e.preventDefault()}
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-500 dark:hover:text-white"
        aria-label="Scroll to About section"
      >
        <span>Scroll</span>
        <ChevronDown size={18} className="animate-bounce" aria-hidden />
      </a>
    </section>
  );
}

function IdentityCard() {
  const lines = [
    { k: 'operations', v: 'warehouse · inventory · manufacturing' },
    { k: 'systems', v: 'ERP · SQL Server · VB.NET · C#' },
    { k: 'building', v: 'web apps · PWAs · automation' },
    { k: 'exploring', v: 'AI-assisted development' },
  ];
  return (
    <div className="card relative overflow-hidden p-6">
      <div className="absolute -top-24 -right-24 h-48 w-48 rounded-full bg-electric-500/20 blur-3xl" aria-hidden />
      <div className="flex items-center gap-4">
        {profile.photo ? (
          <img src={asset(profile.photo)} alt={profile.name} className="h-16 w-16 rounded-2xl object-cover" />
        ) : (
          <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-electric-500 to-glow-400 text-xl font-bold text-white">
            {profile.initials}
          </div>
        )}
        <div>
          <p className="font-semibold tracking-tight">{profile.name}</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">{profile.subtitle}</p>
        </div>
      </div>
      <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50/80 p-4 font-mono text-[12.5px] leading-6 dark:border-white/[0.06] dark:bg-ink-950/60">
        <p className="text-slate-400 dark:text-slate-500">// jed.profile</p>
        {lines.map((l) => (
          <p key={l.k}>
            <span className="text-electric-600 dark:text-electric-400">{l.k}</span>
            <span className="text-slate-400">: </span>
            <span className="text-slate-700 dark:text-slate-300">{l.v}</span>
          </p>
        ))}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-slate-600 italic dark:text-slate-400">“{profile.brandStatement}”</p>
    </div>
  );
}
