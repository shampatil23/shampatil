import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import {
  submitContactMessage,
  validateContactForm,
  type ContactValidationErrors,
} from '../../services/contactService';
import type { ContactFormPayload } from '../../types/portfolio';

interface ContactFormProps {
  compact?: boolean;
}

const INITIAL_VALUES: ContactFormPayload = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactForm({ compact = false }: ContactFormProps) {
  const [values, setValues] = useState<ContactFormPayload>(INITIAL_VALUES);
  const [fieldErrors, setFieldErrors] = useState<ContactValidationErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);

  const handleChange = (field: keyof ContactFormPayload, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) setSubmitError(null);
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(null);

    const errors = validateContactForm(values);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitContactMessage(values);
      setSubmitSuccess(result.message);
      setValues(INITIAL_VALUES);
      setFieldErrors({});
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Unable to send your message right now.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-2xl border border-[#E4E4E7] bg-white ${
        compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'
      }`}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(fieldErrors.name)}
            className={`mt-2 w-full rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] transition-colors focus:bg-white focus:outline-none ${
              fieldErrors.name
                ? 'border-[#DC2626]'
                : 'border-[#E4E4E7] focus:border-[#0A0A0A]'
            }`}
          />
          {fieldErrors.name && (
            <p className="mt-1.5 text-xs text-[#DC2626]">{fieldErrors.name}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(fieldErrors.email)}
            className={`mt-2 w-full rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] transition-colors focus:bg-white focus:outline-none ${
              fieldErrors.email
                ? 'border-[#DC2626]'
                : 'border-[#E4E4E7] focus:border-[#0A0A0A]'
            }`}
          />
          {fieldErrors.email && (
            <p className="mt-1.5 text-xs text-[#DC2626]">{fieldErrors.email}</p>
          )}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          value={values.subject}
          onChange={(e) => handleChange('subject', e.target.value)}
          placeholder="Internship opportunity, collaboration, or project inquiry"
          aria-invalid={Boolean(fieldErrors.subject)}
          className={`mt-2 w-full rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] transition-colors focus:bg-white focus:outline-none ${
            fieldErrors.subject
              ? 'border-[#DC2626]'
              : 'border-[#E4E4E7] focus:border-[#0A0A0A]'
          }`}
        />
        {fieldErrors.subject && (
          <p className="mt-1.5 text-xs text-[#DC2626]">{fieldErrors.subject}</p>
        )}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold tracking-[0.08em] text-[#0A0A0A] uppercase"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={compact ? 4 : 5}
          value={values.message}
          onChange={(e) => handleChange('message', e.target.value)}
          placeholder="Share a brief overview of your project, role, or idea..."
          aria-invalid={Boolean(fieldErrors.message)}
          className={`mt-2 w-full resize-y rounded-xl border bg-[#FAFAFA] px-4 py-3 text-sm text-[#0A0A0A] placeholder:text-[#A1A1AA] transition-colors focus:bg-white focus:outline-none ${
            fieldErrors.message
              ? 'border-[#DC2626]'
              : 'border-[#E4E4E7] focus:border-[#0A0A0A]'
          }`}
        />
        {fieldErrors.message && (
          <p className="mt-1.5 text-xs text-[#DC2626]">{fieldErrors.message}</p>
        )}
      </div>

      {submitError && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-3 text-sm text-[#991B1B]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{submitError}</span>
        </div>
      )}

      {submitSuccess && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#E4E4E7] bg-[#F4F4F5] px-4 py-3 text-sm text-[#0A0A0A]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0A0A0A]" />
          <span>{submitSuccess}</span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-xs text-[#71717A]">
          Submissions are validated and stored via Firebase Realtime Database.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0A0A0A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#27272A] disabled:cursor-not-allowed disabled:opacity-60 whitespace-nowrap shrink-0"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <ArrowRight className="h-4 w-4" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
