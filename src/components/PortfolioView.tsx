import { ArrowRight, Smartphone, ShoppingBag, BarChart3 } from 'lucide-react';
import {
  COMPACT_TECH_STACK,
  EXPERIENCES,
  PROJECTS,
  type ProjectItem,
} from '../data/portfolioData';
import { Footer } from './Footer';

interface PortfolioViewProps {
  onSelectProject: (project: ProjectItem) => void;
  onDiscussProject: (projectTitle: string) => void;
}

function ProjectIcon({ id }: { id: ProjectItem['id'] }) {
  if (id === 'bpr') {
    return <Smartphone className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />;
  }
  if (id === 'urban') {
    return <ShoppingBag className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />;
  }
  return <BarChart3 className="w-[18px] h-[18px] text-primary shrink-0" aria-hidden="true" />;
}

export function PortfolioView({ onSelectProject, onDiscussProject }: PortfolioViewProps) {
  return (
    <div className="flex-1 flex flex-col justify-between bg-pure-alabaster">
      <main className="flex-1 max-w-6xl w-full mx-auto px-6 py-12 flex flex-col gap-12">
        {/* Intro Header */}
        <section className="flex flex-col gap-2">
          <span className="self-start px-3 py-1 rounded-full bg-mist-olive text-on-mist-olive font-label text-[12px] font-medium leading-4 tracking-[0.025em]">
            Selected Works
          </span>
          <h1 className="font-headline text-[24px] lg:text-[34px] leading-[30px] lg:leading-[40px] tracking-[-0.015em] font-bold text-deep-ink">
            Portfolio &amp; Project
          </h1>
          <p className="font-body text-[16px] leading-6 text-muted-slate max-w-prose">
            Project web, PWA, e-commerce, dan analisis data yang dikerjain dengan fokus ke kecepatan
            akses dan alur user yang bersih.
          </p>
        </section>

        {/* Featured Projects */}
        <section
          aria-label="Daftar project pilihan"
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
        >
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              onClick={() => onSelectProject(project)}
              className="h-full p-6 rounded-[12px] border border-outline-subtle bg-pure-alabaster flex flex-col justify-between gap-4 hover:border-primary transition-colors duration-150 cursor-pointer"
            >
              <div className="flex flex-col gap-2">
                <header className="flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-mist-olive text-on-mist-olive font-label text-[12px] font-medium leading-4 tracking-[0.02em]">
                    {project.categoryLabel}
                  </span>
                  <ProjectIcon id={project.id} />
                </header>
                <h2 className="font-title text-[16px] leading-[22px] font-semibold text-deep-ink pt-0.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectProject(project);
                    }}
                    className="text-left hover:text-primary transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    {project.title}
                  </button>
                </h2>
                <p className="font-body text-[14px] leading-[22px] text-muted-slate">
                  {project.shortDescription}
                </p>
              </div>

              <footer className="pt-2.5 border-t border-outline-subtle flex items-center justify-between gap-3">
                <span className="font-label text-[12px] font-medium leading-4 text-muted-slate whitespace-nowrap">
                  {project.techStack.join(' · ')}
                </span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDiscussProject(project.title);
                  }}
                  className="inline-flex items-center gap-1 text-primary hover:text-sage-olive-deep font-label text-[14px] font-semibold leading-5 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <span>Diskusi</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </section>

        {/* Experience Highlights */}
        <section className="flex flex-col gap-4">
          <h2 className="font-headline text-[24px] leading-8 tracking-[-0.015em] font-bold text-deep-ink">
            Pengalaman Kerja
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
            {EXPERIENCES.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="h-full p-6 rounded-[12px] border border-outline-subtle bg-pure-alabaster flex flex-col gap-1"
              >
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-title text-[16px] leading-[22px] font-semibold text-deep-ink">
                    {item.company}
                  </h3>
                  <span className="font-label text-[12px] font-medium leading-4 text-muted-slate whitespace-nowrap shrink-0 tabular-nums pt-0.5">
                    {item.period}
                  </span>
                </div>
                <p className="font-label text-[14px] font-semibold leading-5 text-primary">
                  {item.role}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer items={COMPACT_TECH_STACK} />
    </div>
  );
}
