import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import { usePageMeta } from '../lib/seo';

export default function NotFound() {
  usePageMeta({ title: 'Page not found', description: 'The page you are looking for does not exist.' });
  return (
    <section className="relative isolate flex min-h-[80svh] items-center pt-24">
      <div aria-hidden className="grid-bg absolute inset-0 -z-10" />
      <div className="container-x text-center">
        <p className="font-mono text-sm font-semibold text-electric-600 dark:text-electric-400">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-6xl">This page isn’t in stock.</h1>
        <p className="mx-auto mt-4 max-w-md text-slate-600 dark:text-slate-400">
          The page you’re looking for doesn’t exist or has been moved. Let’s get you back to a known location.
        </p>
        <Link to="/" className="btn btn-primary mt-8">
          <ArrowLeft size={16} aria-hidden /> Back to home
        </Link>
      </div>
    </section>
  );
}
