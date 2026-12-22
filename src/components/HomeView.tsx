import { Mail, FileDown } from 'lucide-react';
import { FULL_TECH_STACK, PROFILE, type ViewId } from '../data/portfolioData';
import { Footer } from './Footer';
import { SafeImage } from './SafeImage';

interface HomeViewProps {
  onNavigate: (view: ViewId) => void;
  onOpenCv: () => void;
}

const SOCIAL_LINKS = [
  {
    label: 'Instagram Wisnu Ardiansyah',
    href: PROFILE.instagramHref,
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    ),
  },
  {
    label: 'GitHub Wisnu Ardiansyah',
    href: PROFILE.githubHref,
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
    ),
  },
  {
    label: 'WhatsApp Wisnu Ardiansyah',
    href: PROFILE.whatsappHref,
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
      </svg>
    ),
  },
  {
    label: 'LinkedIn Wisnu Ardiansyah',
    href: PROFILE.linkedinHref,
    icon: (
      <svg
        className="w-4 h-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
];

export function HomeView({ onNavigate, onOpenCv }: HomeViewProps) {
  return (
    <main className="flex-1 min-h-0 flex flex-col justify-between bg-pure-alabaster">
      {/* Desktop Center Stage (Strict 100dvh Zero-Scroll) */}
      <div className="hidden lg:grid flex-1 min-h-0 max-w-7xl w-full mx-auto px-12 grid-cols-12 items-stretch gap-4">
        {/* Left Column: Vertically Centered Intro & CTA */}
        <div className="col-span-3 flex flex-col items-start justify-center gap-5 self-center z-10">
          <div className="flex flex-col gap-1">
            <span className="font-body text-[16px] leading-6 text-muted-slate">
              {PROFILE.greeting}
            </span>
            <h1 className="font-display text-[44px] leading-[50px] tracking-[-0.02em] font-extrabold text-deep-ink text-balance">
              {PROFILE.fullName}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-[4px] bg-primary text-on-primary hover:bg-sage-olive-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-[13px] font-semibold uppercase tracking-[0.06em]">
                Hire Me
              </span>
            </button>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-10 h-10 rounded-full border border-outline-subtle flex items-center justify-center text-deep-ink hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-150 shrink-0"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-1.5 font-label text-[13px] font-medium text-muted-slate hover:text-primary underline underline-offset-4 transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            <FileDown className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Download CV</span>
          </button>
        </div>

        {/* Center Column: Enlarged Line-Art Portrait Flush Above Footer */}
        <div className="col-span-6 h-full min-h-0 flex items-end justify-center overflow-visible pt-4">
          <SafeImage
            src={PROFILE.portraitSrc}
            alt={PROFILE.portraitAlt}
            fallbackLabel={PROFILE.fullName}
            className="w-[155%] xl:w-[160%] max-w-[920px] max-h-[80dvh] h-auto object-contain object-bottom mix-blend-multiply select-none pointer-events-none"
          />
        </div>

        {/* Right Column: Vertically Centered Role Statement */}
        <div className="col-span-3 flex flex-col items-end justify-center gap-1 self-center text-right z-10">
          <span className="font-body text-[16px] leading-6 text-muted-slate">
            {PROFILE.roleKicker}
          </span>
          <h2 className="font-headline text-[34px] leading-[40px] tracking-[-0.015em] font-bold text-deep-ink text-balance">
            {PROFILE.roleTitle}
          </h2>
        </div>
      </div>

      {/* Mobile & Tablet Split Hero */}
      <div className="flex lg:hidden flex-1 flex-col justify-between">
        <div className="flex-1 bg-pure-alabaster flex items-end justify-center px-2 pt-4 overflow-hidden min-h-[260px]">
          <SafeImage
            src={PROFILE.portraitSrc}
            alt={PROFILE.portraitAlt}
            fallbackLabel={PROFILE.fullName}
            className="w-[165%] sm:w-[135%] max-w-none h-auto max-h-[340px] sm:max-h-[420px] object-contain object-bottom mix-blend-multiply select-none pointer-events-none"
          />
        </div>

        <section className="w-full bg-obsidian-charcoal text-on-obsidian-charcoal px-6 py-8 flex flex-col items-center text-center gap-2">
          <span className="font-body text-[14px] leading-5 text-charcoal-muted">
            {PROFILE.greeting}
          </span>
          <p className="font-display text-[28px] leading-[34px] tracking-[-0.015em] font-extrabold text-on-obsidian-charcoal text-balance">
            {PROFILE.fullName}
          </p>
          <div className="w-48 border-t border-charcoal-muted/30 my-1.5" aria-hidden="true" />
          <p className="font-headline text-[18px] leading-6 font-bold text-on-obsidian-charcoal">
            {PROFILE.roleTitle}
          </p>

          <div className="pt-3 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center justify-center gap-2 px-8 py-2.5 min-h-[44px] rounded-[4px] bg-primary text-on-primary hover:bg-sage-olive-deep transition-colors duration-150 whitespace-nowrap cursor-pointer"
            >
              <Mail className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-[14px] font-semibold uppercase tracking-[0.06em]">
                Hire Me
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCv}
              className="font-label text-[13px] font-medium text-charcoal-muted hover:text-on-obsidian-charcoal underline underline-offset-4 min-h-[40px] px-2 cursor-pointer"
            >
              Download CV
            </button>

            <div className="flex items-center gap-2.5 pt-1">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-10 h-10 rounded-full border border-charcoal-muted/30 flex items-center justify-center text-charcoal-muted hover:border-on-obsidian-charcoal hover:text-on-obsidian-charcoal transition-colors duration-150"
                >
                  {link.icon}
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Desktop Dark Tech Stack Footer */}
      <Footer items={FULL_TECH_STACK} className="hidden lg:block py-3" />
    </main>
  );
}
