import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Mail,
  Send,
  X,
} from 'lucide-react';
import { PROFILE, type ProfilePhoto, type ProjectItem } from '../data/cvData';
import {
  buildMailtoUrl,
  validateInquiryForm,
  type InquiryFormInput,
} from '../utils/portfolioLogic';

const DRAFT_STORAGE_KEY = 'abdellatif-cv-inquiry-draft';

export function ProjectDossierModal({
  project,
  onClose,
  onPrev,
  onNext,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="paper-sheet relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#1c222c]/20 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1c222c]/14 pb-4">
          <div>
            <p className="text-xs font-mono text-[#525d6d]">{project.categoryLabel}</p>
            <h3
              id="project-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-[#1c222c]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {project.title}
            </h3>
            <p className="text-sm text-[#424d5c]">{project.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#1c222c]/20 bg-white text-[#1c222c] transition-colors hover:bg-[#fce868]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="mt-5 space-y-2.5 text-[15px] leading-relaxed text-[#2c3440]">
          {project.bullets.map((bullet, idx) => (
            <li key={idx} className="flex gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1c222c]" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-[#1c222c]/12 pt-4">
          <p className="text-xs font-mono text-[#4a5568]">
            {project.stack.join(' · ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#1c222c]/14 pt-4">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#1c222c]/20 bg-white px-3 py-2 text-xs font-medium text-[#1c222c] transition-colors hover:bg-[#efece4] whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#1c222c]/20 bg-white px-3 py-2 text-xs font-medium text-[#1c222c] transition-colors hover:bg-[#efece4] whitespace-nowrap shrink-0"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-[40px] items-center gap-2 rounded-md bg-[#1c222c] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#313b4b] whitespace-nowrap shrink-0"
            >
              View on GitHub
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : (
            <span className="text-xs font-mono text-[#6b7280] whitespace-nowrap shrink-0">
              Private repository
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export function PhotoLightboxModal({
  photos,
  activeIndex,
  onClose,
  onPrev,
  onNext,
}: {
  photos: ProfilePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, onClose, onPrev, onNext]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/85 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Photo: ${photo.caption}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-md bg-[#faf8f3] p-4 pb-5 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo"
          className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-md border border-[#1c222c]/20 bg-white/95 text-[#1c222c] shadow-sm hover:bg-[#fce868]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="overflow-hidden rounded-sm bg-[#1c222c]">
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            className="max-h-[68vh] w-full object-contain"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-base font-bold text-[#1c222c]" style={{ fontFamily: 'var(--font-display)' }}>
              {photo.caption}
            </p>
            <p className="text-xs font-mono text-[#525d6d] tabular-nums">
              {photo.location} · {activeIndex + 1} / {photos.length}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous photo"
              className="flex min-h-[40px] items-center gap-1 rounded-md border border-[#1c222c]/20 bg-white px-3 py-2 text-xs font-medium text-[#1c222c] hover:bg-[#efece4]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next photo"
              className="flex min-h-[40px] items-center gap-1 rounded-md border border-[#1c222c]/20 bg-white px-3 py-2 text-xs font-medium text-[#1c222c] hover:bg-[#efece4]"
            >
              Next
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ContactInquiryModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [form, setForm] = useState<InquiryFormInput>(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as InquiryFormInput;
      }
    } catch {
      // Ignore storage access errors
    }
    return { name: '', email: '', subject: '', message: '' };
  });
  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormInput, string>>>({});
  const [submissionStatus, setSubmissionStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [submissionError, setSubmissionError] = useState('');
  const [honeypot, setHoneypot] = useState('');

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    try {
      const hasDraft = Object.values(form).some((value) => value.trim().length > 0);
      if (hasDraft) {
        window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
      } else {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [form]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const result = validateInquiryForm(form);
    setErrors(result.errors);
    if (!result.valid) {
      return;
    }

    setSubmissionStatus('sending');
    setSubmissionError('');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          _replyto: form.email.trim(),
          _subject: form.subject.trim() || `Portfolio inquiry from ${form.name.trim()}`,
          message: form.message.trim(),
          _honey: honeypot,
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | { success?: boolean | string; message?: string }
        | null;
      if (!response.ok || result?.success === false || result?.success === 'false') {
        throw new Error(result?.message || 'The email service rejected this message.');
      }

      setSubmissionStatus('sent');
      setForm({ name: '', email: '', subject: '', message: '' });
      setHoneypot('');
    } catch {
      setSubmissionStatus('error');
      setSubmissionError('Your message could not be sent right now. Please try again or email me directly.');
    }
  };

  const resetForm = () => {
    setForm({ name: '', email: '', subject: '', message: '' });
    setErrors({});
    setSubmissionStatus('idle');
    setSubmissionError('');
    setHoneypot('');
    try {
      window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0f172a]/70 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={onClose}
    >
      <div
        className="paper-sheet relative w-full max-w-lg rounded-lg border border-[#1c222c]/20 p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#1c222c]/14 pb-4">
          <div>
            <h3
              id="contact-modal-title"
              className="text-xl font-bold text-[#1c222c]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Send a message
            </h3>
            <p className="mt-1 text-xs font-mono text-[#525d6d]">{PROFILE.email}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close message form"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-[#1c222c]/20 bg-white text-[#1c222c] hover:bg-[#fce868]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {submissionStatus === 'sent' ? (
          <div className="mt-6 space-y-4">
            <div aria-live="polite" className="rounded-md border border-[#166534]/30 bg-[#eef9f1] p-4 text-[#14532d]">
              <div className="flex items-center gap-2 font-semibold">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Message submitted</span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed">
                Your message was sent to the email service for delivery to {PROFILE.email}.
              </p>
            </div>
            <button
              type="button"
              onClick={resetForm}
              className="min-h-[42px] rounded-md border border-[#1c222c]/20 bg-white px-4 py-2 text-sm font-medium text-[#1c222c] hover:bg-[#efece4]"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
            {submissionStatus === 'error' && (
              <div role="alert" className="rounded-md border border-[#b91c1c]/25 bg-[#fef2f2] p-3 text-sm text-[#991b1b]">
                <p>{submissionError}</p>
                <a
                  href={buildMailtoUrl(PROFILE.email, form)}
                  className="mt-2 inline-flex items-center gap-1.5 font-medium underline underline-offset-2"
                >
                  <Mail className="h-4 w-4" />
                  Open email app
                </a>
              </div>
            )}
            <div aria-hidden="true" className="hidden">
              <label htmlFor="inquiry-website">Leave this field empty</label>
              <input
                id="inquiry-website"
                type="text"
                name="_honey"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>
            <div>
              <label htmlFor="inquiry-name" className="block text-xs font-mono font-medium text-[#2d343e]">
                Name *
              </label>
              <input
                id="inquiry-name"
                type="text"
                name="name"
                value={form.name}
                onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="Your name"
                className="mt-1 w-full rounded-md border border-[#1c222c]/25 bg-white px-3 py-2.5 text-sm text-[#1c222c] placeholder:text-[#86909e]"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <p className="mt-1 text-xs text-[#b91c1c]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="inquiry-email" className="block text-xs font-mono font-medium text-[#2d343e]">
                Email *
              </label>
              <input
                id="inquiry-email"
                type="email"
                name="email"
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-md border border-[#1c222c]/25 bg-white px-3 py-2.5 text-sm text-[#1c222c] placeholder:text-[#86909e]"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <p className="mt-1 text-xs text-[#b91c1c]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="inquiry-subject" className="block text-xs font-mono font-medium text-[#2d343e]">
                Subject
              </label>
              <input
                id="inquiry-subject"
                type="text"
                name="subject"
                value={form.subject}
                onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                placeholder="Optional subject"
                className="mt-1 w-full rounded-md border border-[#1c222c]/25 bg-white px-3 py-2.5 text-sm text-[#1c222c] placeholder:text-[#86909e]"
              />
            </div>

            <div>
              <label htmlFor="inquiry-message" className="block text-xs font-mono font-medium text-[#2d343e]">
                Message *
              </label>
              <textarea
                id="inquiry-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Write your message"
                className="mt-1 w-full resize-y rounded-md border border-[#1c222c]/25 bg-white px-3 py-2.5 text-sm text-[#1c222c] placeholder:text-[#86909e]"
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="mt-1 text-xs text-[#b91c1c]">{errors.message}</p>}
            </div>

            <p className="text-[11px] leading-relaxed text-[#667085]">
              Messages are delivered through FormSubmit.
            </p>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[42px] rounded-md border border-[#1c222c]/20 bg-white px-4 py-2 text-sm font-medium text-[#1c222c] hover:bg-[#efece4]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submissionStatus === 'sending'}
                className="flex min-h-[42px] items-center gap-2 rounded-md bg-[#1c222c] px-5 py-2 text-sm font-medium text-white hover:bg-[#313b4b] disabled:cursor-wait disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {submissionStatus === 'sending' ? 'Sending…' : 'Send Message'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
