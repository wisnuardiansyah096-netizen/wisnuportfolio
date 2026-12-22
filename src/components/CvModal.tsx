import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  EXPERIENCES,
  FULL_TECH_STACK,
  PROFILE,
  PROJECTS,
  generatePlainTextCv,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const content = generatePlainTextCv();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV-Wisnu-Ardiansyah.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      className="fixed inset-0 z-50 bg-obsidian-charcoal/65 flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-pure-alabaster border border-outline-subtle rounded-[12px] max-w-2xl w-full max-h-[90dvh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Controls */}
        <div className="px-6 py-4 border-b border-outline-subtle flex items-center justify-between gap-4 shrink-0 no-print">
          <div className="min-w-0">
            <span className="font-label text-[12px] font-medium text-primary">
              Curriculum Vitae
            </span>
            <h3
              id="cv-modal-title"
              className="font-headline text-[18px] font-bold text-deep-ink truncate"
            >
              {PROFILE.fullName}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog CV"
            className="w-9 h-9 rounded-full border border-outline-subtle text-deep-ink hover:border-primary hover:text-primary flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Printable CV Body */}
        <div
          id="cv-printable-area"
          className="p-6 sm:p-8 overflow-y-auto flex flex-col gap-6 font-body text-[14px] leading-relaxed text-deep-ink"
        >
          <div className="border-b border-outline-subtle pb-4 flex flex-col gap-1">
            <h2 className="font-display text-[24px] font-extrabold text-deep-ink">
              {PROFILE.fullName}
            </h2>
            <p className="font-label text-[14px] font-semibold text-primary">
              {PROFILE.roleTitle} &amp; IT Support
            </p>
            <p className="font-body text-[13px] text-muted-slate">
              {PROFILE.email}
              <span aria-hidden="true" className="mx-2 text-outline-subtle">
                ·
              </span>
              {PROFILE.whatsappNumber}
              <span aria-hidden="true" className="mx-2 text-outline-subtle">
                ·
              </span>
              {PROFILE.location}
            </p>
          </div>

          <section className="flex flex-col gap-1.5">
            <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
              Ringkasan Profil
            </h4>
            <p className="text-muted-slate">{PROFILE.aboutBio}</p>
          </section>

          <section className="flex flex-col gap-3">
            <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
              Pengalaman Kerja
            </h4>
            <div className="flex flex-col gap-3">
              {EXPERIENCES.map((exp) => (
                <div key={`${exp.company}-${exp.period}`} className="flex flex-col gap-0.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-title font-semibold text-deep-ink">
                      {exp.role} — {exp.company}
                    </span>
                    <span className="font-mono text-[12px] text-muted-slate tabular-nums">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[13px] text-muted-slate">{exp.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-2.5">
            <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
              Pendidikan
            </h4>
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <span className="font-title font-semibold text-deep-ink">{edu.institution}</span>
                  <span className="text-muted-slate"> — {edu.degree}</span>
                </div>
                <span className="font-mono text-[12px] text-muted-slate tabular-nums">
                  {edu.period}
                </span>
              </div>
            ))}
          </section>

          <section className="flex flex-col gap-1.5">
            <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
              Pencapaian
            </h4>
            <p className="font-medium text-deep-ink">{PROFILE.achievement.title}</p>
          </section>

          <section className="flex flex-col gap-1.5">
            <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
              Project Pilihan
            </h4>
            <ul className="flex flex-col gap-1 text-[13px] text-muted-slate list-disc pl-5">
              {PROJECTS.map((proj) => (
                <li key={proj.id}>
                  <span className="font-medium text-deep-ink">{proj.title}</span> ({proj.year}) —{' '}
                  {proj.techStack.join(', ')}
                </li>
              ))}
            </ul>
          </section>

          <section className="flex flex-col gap-1.5">
            <h4 className="font-label text-[12px] font-semibold uppercase tracking-[0.06em] text-primary">
              Keahlian Teknis
            </h4>
            <p className="text-[13px] text-muted-slate">{FULL_TECH_STACK.join(' · ')}</p>
          </section>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-outline-subtle bg-surface-muted flex flex-wrap items-center justify-end gap-3 shrink-0 no-print">
          <button
            type="button"
            onClick={handleDownloadTxt}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-[4px] border border-outline-subtle bg-pure-alabaster text-deep-ink hover:bg-mist-olive transition-colors duration-150 font-label text-[13px] font-medium cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Unduh (.txt)</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[4px] bg-primary text-on-primary hover:bg-sage-olive-deep transition-colors duration-150 font-label text-[13px] font-semibold cursor-pointer"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Cetak / Simpan PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}
