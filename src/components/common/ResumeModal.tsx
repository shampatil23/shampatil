import { useEffect } from 'react';
import { Download, ExternalLink, Mail, Phone, Printer, X } from 'lucide-react';
import {
  DEFAULT_EDUCATION,
  DEFAULT_EXPERIENCE,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SOCIAL_LINKS,
  DEFAULT_STATS,
  DEFAULT_TECHNOLOGIES,
  RESUME_PDF_PATH,
} from '../../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
  resumeUrl?: string | null;
}

export function ResumeModal({ open, onClose, resumeUrl }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const pdfHref = resumeUrl || RESUME_PDF_PATH;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white p-6 shadow-2xl sm:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E4E4E7] pb-6">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#71717A] uppercase">
              Official Resume
            </p>
            <h2
              id="resume-modal-title"
              className="mt-1 text-2xl font-bold tracking-tight text-[#0A0A0A]"
            >
              {DEFAULT_PROFILE.name}
            </h2>
            <p className="mt-1 text-sm text-[#52525B]">
              {DEFAULT_PROFILE.eyebrow} · {DEFAULT_PROFILE.location}
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#52525B]">
              {DEFAULT_SOCIAL_LINKS.email && (
                <a
                  href={`mailto:${DEFAULT_SOCIAL_LINKS.email}`}
                  className="inline-flex items-center gap-1 hover:text-[#0A0A0A] hover:underline"
                >
                  <Mail className="h-3 w-3" />
                  <span>{DEFAULT_SOCIAL_LINKS.email}</span>
                </a>
              )}
              {DEFAULT_SOCIAL_LINKS.phone && (
                <a
                  href={`tel:${DEFAULT_SOCIAL_LINKS.phone.replace(/[^+\d]/g, '')}`}
                  className="inline-flex items-center gap-1 tabular-nums hover:text-[#0A0A0A] hover:underline"
                >
                  <Phone className="h-3 w-3" />
                  <span>{DEFAULT_SOCIAL_LINKS.phone}</span>
                </a>
              )}
              {DEFAULT_SOCIAL_LINKS.github && (
                <a
                  href={DEFAULT_SOCIAL_LINKS.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#0A0A0A] hover:underline"
                >
                  <span>github.com/shampatil23</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={pdfHref}
              download="Sham_Patil_SDE_Resume.pdf"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#27272A] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print resume summary"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5]"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] text-[#0A0A0A] transition-colors hover:bg-[#F4F4F5]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 space-y-8 text-sm text-[#27272A]">
          <section>
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
              Professional Summary
            </h3>
            <p className="mt-2 leading-relaxed text-[#52525B]">
              {DEFAULT_PROFILE.heroDescription}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#0A0A0A]">
              {DEFAULT_STATS.map((stat, idx) => (
                <span key={stat.id} className="tabular-nums">
                  {stat.value} {stat.label}
                  {idx < DEFAULT_STATS.length - 1 ? ' ·' : ''}
                </span>
              ))}
            </div>
          </section>

          <section className="grid gap-6 border-t border-[#E4E4E7] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
                Experience &amp; Leadership
              </h3>
              <ul className="mt-3 space-y-3.5">
                {DEFAULT_EXPERIENCE.map((item) => (
                  <li key={item.id}>
                    <p className="font-semibold text-[#0A0A0A]">{item.role}</p>
                    <p className="text-xs text-[#52525B]">
                      {item.organization}
                      {item.location ? `, ${item.location}` : ''}
                      {item.period ? ` · ${item.period}` : ''}
                    </p>
                    <p className="mt-0.5 text-xs text-[#71717A]">{item.summary}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
                Education &amp; Certification
              </h3>
              <ul className="mt-3 space-y-3.5">
                {DEFAULT_EDUCATION.map((edu) => (
                  <li key={edu.id}>
                    <p className="font-semibold text-[#0A0A0A]">{edu.degree}</p>
                    <p className="text-xs text-[#52525B]">
                      {edu.institution}
                      {edu.affiliation ? ` · ${edu.affiliation}` : ''}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-[#0A0A0A] tabular-nums">
                      {edu.credential}
                    </p>
                  </li>
                ))}
                <li className="border-t border-[#E4E4E7] pt-3">
                  <p className="font-semibold text-[#0A0A0A]">
                    Python Programming Fundamentals
                  </p>
                  <p className="text-xs text-[#52525B]">
                    IIT Bombay Spoken Tutorial · 95% Score
                  </p>
                </li>
              </ul>
            </div>
          </section>

          <section className="border-t border-[#E4E4E7] pt-6">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
              Featured Projects
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {DEFAULT_PROJECTS.filter((p) => p.featured).map((project) => (
                <div
                  key={project.id}
                  className="rounded-xl border border-[#E4E4E7] p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-[#0A0A0A]">{project.name}</p>
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.name}`}
                        className="shrink-0 text-[#52525B] hover:text-[#0A0A0A]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-[#71717A]">
                    {project.category}
                    {project.period ? ` · ${project.period}` : ''}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#52525B]">
                    {project.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="border-t border-[#E4E4E7] pt-6">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-[#71717A] uppercase">
              Technical Skills
            </h3>
            <div className="mt-3 space-y-2">
              {DEFAULT_TECHNOLOGIES.map((group) => (
                <p key={group.id} className="text-xs leading-relaxed text-[#52525B]">
                  <span className="font-semibold text-[#0A0A0A]">
                    {group.category}:{' '}
                  </span>
                  {group.items.map((item) => item.name).join(', ')}
                </p>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
