import { AlertCircle, CheckCircle2, Loader2, Mail, Send } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { contact } from '../content/profile';
import { site } from '../content/site';
import { ResumeButton } from '../components/ResumeButton';
import { Reveal, SectionHeading } from '../components/Reveal';
import { SocialLinks } from '../components/SocialLinks';
import {
  LIMITS,
  looksLikeSpam,
  mailtoHref,
  sendContact,
  validateContact,
  type ContactErrors,
  type ContactFields,
} from '../lib/contact';
import { cn } from '../lib/utils';

type Status = 'idle' | 'sending' | 'sent' | 'error' | 'unconfigured';
const empty: ContactFields = { name: '', email: '', subject: '', message: '', company: '' };

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 flex items-baseline justify-between text-sm font-medium">
        {label}
        {optional && <span className="text-xs font-normal text-slate-400">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
          {error}
        </p>
      )}
    </div>
  );
}

const inputCls = (err?: string) =>
  cn(
    'w-full rounded-xl border bg-white/80 px-4 py-3 text-[15px] text-slate-900 placeholder:text-slate-400 transition outline-none focus:border-electric-500 focus:ring-4 focus:ring-electric-500/15 dark:bg-ink-950/50 dark:text-white dark:placeholder:text-slate-500',
    err ? 'border-rose-500/70' : 'border-slate-200 dark:border-white/10',
  );

export function ContactForm({ endpoint = site.formEndpoint }: { endpoint?: string | null }) {
  const [fields, setFields] = useState<ContactFields>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>('idle');
  const startedAt = useRef(Date.now());

  const set = (k: keyof ContactFields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFields((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // The resume button may pre-fill the message directly in the DOM.
    const form = e.currentTarget;
    const current = { ...fields, message: (form.elements.namedItem('message') as HTMLTextAreaElement).value };
    const v = validateContact(current);
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      return;
    }
    if (looksLikeSpam(current, startedAt.current)) {
      // Silently pretend nothing happened for bots; humans who were too fast just retry.
      setStatus('error');
      return;
    }
    if (!endpoint) {
      setStatus('unconfigured');
      return;
    }
    setStatus('sending');
    try {
      await sendContact(endpoint, current);
      setStatus('sent');
      setFields(empty);
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="card flex flex-col items-center p-10 text-center">
        <CheckCircle2 size={40} className="text-emerald-500" aria-hidden />
        <h3 className="mt-4 text-xl font-semibold">Message sent</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">Thanks for reaching out — I’ll get back to you as soon as I can.</p>
        <button type="button" className="btn btn-ghost mt-6" onClick={() => setStatus('idle')}>
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card relative space-y-5 p-6 sm:p-8" aria-label="Contact form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="contact-name" label="Name" error={errors.name}>
          <input
            id="contact-name"
            name="name"
            autoComplete="name"
            maxLength={LIMITS.name}
            value={fields.name}
            onChange={set('name')}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
            className={inputCls(errors.name)}
            placeholder="Your name"
          />
        </Field>
        <Field id="contact-email" label="Email" error={errors.email}>
          <input
            id="contact-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={fields.email}
            onChange={set('email')}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
            className={inputCls(errors.email)}
            placeholder="you@company.com"
          />
        </Field>
      </div>
      <Field id="contact-subject" label="Subject" optional error={errors.subject}>
        <input
          id="contact-subject"
          name="subject"
          maxLength={LIMITS.subject}
          value={fields.subject}
          onChange={set('subject')}
          className={inputCls(errors.subject)}
          placeholder="Project, role or collaboration"
        />
      </Field>
      <Field id="contact-message" label="Message" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          maxLength={LIMITS.message}
          defaultValue=""
          onChange={set('message')}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
          className={cn(inputCls(errors.message), 'resize-y')}
          placeholder="Tell me a bit about what you’re working on…"
        />
      </Field>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" tabIndex={-1} autoComplete="off" value={fields.company} onChange={set('company')} />
      </div>

      {status === 'error' && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-rose-500/10 p-3 text-sm text-rose-700 dark:text-rose-300">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            Your message couldn’t be sent. Please try again in a moment
            {contact.email ? (
              <>
                , or{' '}
                <a className="font-semibold underline" href={mailtoHref(contact.email, fields)}>
                  email me directly
                </a>
              </>
            ) : null}
            .
          </span>
        </p>
      )}
      {status === 'unconfigured' && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-amber-500/10 p-3 text-sm text-amber-800 dark:text-amber-200">
          <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden />
          <span>
            The contact form isn’t connected yet, so this message was not sent.
            {contact.email ? (
              <>
                {' '}
                <a className="font-semibold underline" href={mailtoHref(contact.email, fields)}>
                  Send it by email instead
                </a>
                .
              </>
            ) : (
              <> Please reach out through one of the links on this page.</>
            )}
          </span>
        </p>
      )}

      <button type="submit" className="btn btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden /> Sending…
          </>
        ) : (
          <>
            <Send size={16} aria-hidden /> Send message
          </>
        )}
      </button>
    </form>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build something that works."
              lead="Have an operational challenge, a system to modernize, or an idea for a digital product? I’d like to hear about it."
            />
            <Reveal delay={0.1} className="mt-8 space-y-5">
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="flex items-center gap-3 text-base font-medium hover:text-electric-600 dark:hover:text-electric-300"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-electric-500/10 text-electric-600 dark:text-electric-300">
                    <Mail size={18} aria-hidden />
                  </span>
                  {contact.email}
                </a>
              )}
              <SocialLinks />
              <ResumeButton />
            </Reveal>
          </div>
          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
