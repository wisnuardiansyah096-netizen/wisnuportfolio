import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onDiscuss: (projectTitle: string) => void;
}

export function ProjectModal({ project, onClose, onDiscuss }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 bg-obsidian-charcoal/65 flex items-center justify-center p-4 sm:p-6 no-print"
      onClick={onClose}
    >
      <div
        className="bg-pure-alabaster border border-outline-subtle rounded-[12px] max-w-2xl w-full max-h-[90dvh] overflow-y-auto flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Preview Header Image */}
        <div className="relative aspect-[16/10] w-full bg-surface-muted border-b border-outline-subtle overflow-hidden shrink-0">
          <SafeImage
            src={project.image}
            alt={project.imageAlt}
            fallbackLabel={project.title}
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup dialog"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-pure-alabaster/95 border border-outline-subtle text-deep-ink hover:border-primary hover:text-primary flex items-center justify-center transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body Content */}
        <div className="p-6 sm:p-8 flex flex-col gap-5">
          <div className="flex flex-col gap-1.5">
            <p className="font-label text-[12px] font-medium text-muted-slate">
              <span>{project.categoryLabel}</span>
              <span aria-hidden="true" className="mx-1.5 text-outline-subtle">
                ·
              </span>
              <span>{project.role}</span>
              <span aria-hidden="true" className="mx-1.5 text-outline-subtle">
                ·
              </span>
              <span className="font-mono tabular-nums">{project.year}</span>
            </p>
            <h3
              id="project-modal-title"
              className="font-headline text-[22px] sm:text-[24px] leading-snug tracking-[-0.015em] font-bold text-deep-ink"
            >
              {project.title}
            </h3>
          </div>

          <p className="font-body text-[15px] leading-relaxed text-muted-slate">
            {project.detailedDescription}
          </p>

          <div className="flex flex-col gap-2">
            <h4 className="font-label text-[13px] font-semibold text-deep-ink">
              Fokus &amp; Hasil Utama
            </h4>
            <ul className="flex flex-col gap-1.5 list-disc pl-5 font-body text-[14px] leading-relaxed text-muted-slate">
              {project.highlights.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>

          <p className="font-mono text-[12px] text-primary pt-1">
            Stack: {project.techStack.join(' · ')}
          </p>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-outline-subtle">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-[4px] border border-outline-subtle text-deep-ink hover:bg-mist-olive transition-colors duration-150 font-label text-[14px] font-medium cursor-pointer"
            >
              Tutup
            </button>
            <button
              type="button"
              onClick={() => {
                const title = project.title;
                onClose();
                onDiscuss(title);
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-[4px] bg-primary text-on-primary hover:bg-sage-olive-deep transition-colors duration-150 font-label text-[14px] font-semibold cursor-pointer"
            >
              <span>Diskusi Project Ini</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
