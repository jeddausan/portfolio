export interface ContactFields {
  name: string;
  email: string;
  subject: string;
  message: string;
  /** Honeypot: real visitors never see or fill this field. */
  company: string;
}

export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const MIN_FILL_MS = 3000;
export const LIMITS = { name: 80, email: 120, subject: 120, message: 4000 };

export function validateContact(f: ContactFields): ContactErrors {
  const e: ContactErrors = {};
  const name = f.name.trim();
  const email = f.email.trim();
  const message = f.message.trim();
  if (name.length < 2) e.name = 'Please enter your name.';
  else if (name.length > LIMITS.name) e.name = `Name must be ${LIMITS.name} characters or fewer.`;
  if (!email) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(email) || email.length > LIMITS.email) e.email = 'Please enter a valid email address.';
  if (f.subject.trim().length > LIMITS.subject) e.subject = `Subject must be ${LIMITS.subject} characters or fewer.`;
  if (message.length < 10) e.message = 'Please write a message of at least 10 characters.';
  else if (message.length > LIMITS.message) e.message = `Message must be ${LIMITS.message} characters or fewer.`;
  return e;
}

/** Returns true if the submission looks automated (honeypot filled or submitted too fast). */
export function looksLikeSpam(f: ContactFields, startedAt: number, now = Date.now()) {
  if (f.company.trim() !== '') return true;
  if (now - startedAt < MIN_FILL_MS) return true;
  const links = (f.message.match(/https?:\/\//gi) || []).length;
  return links > 3;
}

export async function sendContact(endpoint: string, f: ContactFields, signal?: AbortSignal) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      name: f.name.trim(),
      email: f.email.trim(),
      _replyto: f.email.trim(),
      subject: f.subject.trim() || 'Portfolio enquiry',
      _subject: `Portfolio: ${f.subject.trim() || 'New enquiry'}`,
      message: f.message.trim(),
      _gotcha: f.company,
    }),
    signal,
  });
  if (!res.ok) throw new Error(`Form service responded with ${res.status}`);
}

export function mailtoHref(to: string, f: Pick<ContactFields, 'name' | 'subject' | 'message'>) {
  const subject = encodeURIComponent(f.subject.trim() || 'Portfolio enquiry');
  const body = encodeURIComponent(`${f.message.trim()}\n\n— ${f.name.trim()}`);
  return `mailto:${to}?subject=${subject}&body=${body}`;
}
