import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { ThemeProvider } from '../lib/theme';
import { ContactForm } from '../sections/Contact';
import { looksLikeSpam, validateContact } from '../lib/contact';
import { projects, visibleProjects } from '../content/projects';

function renderAt(path = '/') {
  return render(
    <ThemeProvider>
      <MemoryRouter initialEntries={[path]}>
        <App />
      </MemoryRouter>
    </ThemeProvider>,
  );
}

describe('content', () => {
  it('every project has the required fields and a unique slug', () => {
    const slugs = new Set<string>();
    for (const p of projects) {
      expect(p.title && p.description && p.category && p.status).toBeTruthy();
      expect(p.technologies.length).toBeGreaterThan(0);
      expect(p.features.length).toBeGreaterThan(0);
      expect(p.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugs.has(p.slug)).toBe(false);
      slugs.add(p.slug);
    }
  });
});

describe('home page', () => {
  it('renders the hero and primary actions', () => {
    renderAt('/');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Building Better Systems Through');
    expect(screen.getByRole('link', { name: /view my projects/i })).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: /contact me/i }).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('link', { name: /(download|request) resume/i }).length).toBeGreaterThan(0);
  });

  it('filters projects by category', async () => {
    const user = userEvent.setup();
    renderAt('/');
    const group = screen.getByRole('group', { name: /filter projects/i });
    const projectsSection = document.getElementById('projects')!;
    const countCards = () => within(projectsSection).getAllByRole('link', { name: /view details/i }).length;
    expect(countCards()).toBe(visibleProjects.length);

    await user.click(within(group).getByRole('button', { name: /^Personal/ }));
    expect(within(group).getByRole('button', { name: /^Personal/ })).toHaveAttribute('aria-pressed', 'true');
    // Wait for exit animations to finish.
    await vi.waitFor(() => expect(countCards()).toBe(visibleProjects.filter((p) => p.category === 'Personal').length));
  });

  it('toggles the theme', async () => {
    const user = userEvent.setup();
    document.documentElement.classList.add('dark');
    renderAt('/');
    await user.click(screen.getByRole('button', { name: /switch to light theme/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    await user.click(screen.getByRole('button', { name: /switch to dark theme/i }));
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});

describe('routing', () => {
  it('renders a project detail page', async () => {
    renderAt('/projects/bumpbites');
    expect(await screen.findByRole('heading', { level: 1, name: 'BumpBites' })).toBeInTheDocument();
    expect(screen.getByText('Food safety guidance')).toBeInTheDocument();
  });

  it('shows the 404 page for unknown routes and unknown projects', async () => {
    renderAt('/nope');
    expect(await screen.findByText(/isn’t in stock/i)).toBeInTheDocument();
  });

  it('shows the 404 page for an unknown project slug', async () => {
    renderAt('/projects/does-not-exist');
    expect(await screen.findByText(/isn’t in stock/i)).toBeInTheDocument();
  });
});

describe('contact form', () => {
  const ok = { name: 'Ana Cruz', email: 'ana@example.com', subject: '', message: 'Hello there, I have a project.', company: '' };

  it('validates required fields', () => {
    expect(validateContact(ok)).toEqual({});
    const e = validateContact({ ...ok, name: '', email: 'bad', message: 'hi' });
    expect(Object.keys(e).sort()).toEqual(['email', 'message', 'name']);
  });

  it('flags honeypot and too-fast submissions as spam', () => {
    const t = Date.now();
    expect(looksLikeSpam(ok, t - 10_000, t)).toBe(false);
    expect(looksLikeSpam({ ...ok, company: 'Acme' }, t - 10_000, t)).toBe(true);
    expect(looksLikeSpam(ok, t - 500, t)).toBe(true);
  });

  it('shows errors and never claims success when no endpoint is configured', async () => {
    const user = userEvent.setup();
    render(<ContactForm endpoint={null} />);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(screen.getByText('Please enter your name.')).toBeInTheDocument();

    await user.type(screen.getByLabelText('Name'), ok.name);
    await user.type(screen.getByLabelText('Email'), ok.email);
    await user.type(screen.getByLabelText('Message'), ok.message);
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 10_000);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByRole('alert')).toHaveTextContent(/isn’t connected yet/i);
    expect(screen.queryByText(/message sent/i)).not.toBeInTheDocument();
    vi.restoreAllMocks();
  });

  it('posts to the configured endpoint and confirms', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);
    render(<ContactForm endpoint="https://formspree.io/f/test" />);
    await user.type(screen.getByLabelText('Name'), ok.name);
    await user.type(screen.getByLabelText('Email'), ok.email);
    await user.type(screen.getByLabelText('Message'), ok.message);
    vi.spyOn(Date, 'now').mockReturnValue(Date.now() + 10_000);
    await user.click(screen.getByRole('button', { name: /send message/i }));
    expect(await screen.findByText('Message sent')).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledWith('https://formspree.io/f/test', expect.objectContaining({ method: 'POST' }));
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
});
