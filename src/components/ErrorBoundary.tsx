import { Component, type ReactNode } from 'react';

export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div role="alert" className="container-x grid min-h-[70svh] place-items-center pt-24 text-center">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Something went wrong.</h1>
          <p className="mt-3 text-slate-600 dark:text-slate-400">
            Part of this page failed to load — often a network hiccup.
          </p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => window.location.reload()}>
            Reload page
          </button>
        </div>
      </div>
    );
  }
}
