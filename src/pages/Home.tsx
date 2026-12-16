import { lazy, Suspense } from 'react';
import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Expertise } from '../sections/Expertise';
import { Projects } from '../sections/Projects';
import { usePageMeta } from '../lib/seo';

// Below-the-fold sections are split out to keep the first load small.
const Experience = lazy(() => import('../sections/Experience').then((m) => ({ default: m.Experience })));
const TechStack = lazy(() => import('../sections/TechStack').then((m) => ({ default: m.TechStack })));
const Approach = lazy(() => import('../sections/Approach').then((m) => ({ default: m.Approach })));
const Contact = lazy(() => import('../sections/Contact').then((m) => ({ default: m.Contact })));

function SectionFallback() {
  return <div className="container-x py-24" aria-hidden><div className="h-40 animate-pulse rounded-2xl bg-slate-200/50 dark:bg-white/[0.03]" /></div>;
}

export default function Home() {
  usePageMeta({ path: '/' });
  return (
    <>
      <Hero />
      <About />
      <Expertise />
      <Projects />
      <Suspense fallback={<SectionFallback />}>
        <Experience />
        <TechStack />
        <Approach />
        <Contact />
      </Suspense>
    </>
  );
}
