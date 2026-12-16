import { Download, FileText } from 'lucide-react';
import { contact } from '../content/profile';
import { asset, cn, scrollToId } from '../lib/utils';

/**
 * "Download Resume" when a resume file is configured; otherwise "Request Resume",
 * which takes the visitor to the contact form (never a dead link).
 */
export function ResumeButton({ className }: { className?: string }) {
  if (contact.resume) {
    return (
      <a href={asset(contact.resume)} download className={cn('btn btn-ghost', className)}>
        <Download size={16} aria-hidden />
        Download Resume
      </a>
    );
  }
  return (
    <a
      href="#contact"
      onClick={(e) => {
        if (scrollToId('contact')) e.preventDefault();
        const field = document.getElementById('contact-message') as HTMLTextAreaElement | null;
        if (field && !field.value) field.value = 'Hi Jed, could you send me a copy of your resume?';
      }}
      className={cn('btn btn-ghost', className)}
    >
      <FileText size={16} aria-hidden />
      Request Resume
    </a>
  );
}
