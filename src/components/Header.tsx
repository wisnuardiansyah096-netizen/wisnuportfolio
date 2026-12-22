import { PROFILE, type ViewId } from '../data/portfolioData';

interface HeaderProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

export function Header({ activeView, onNavigate }: HeaderProps) {
  const linkClass = (view: ViewId) =>
    `relative font-label text-sm font-semibold whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${
      activeView === view
        ? 'text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:bg-primary'
        : 'text-deep-ink hover:text-primary'
    }`;

  return (
    <header className="w-full bg-pure-alabaster border-b border-outline-subtle/70 shrink-0 z-30 no-print">
      <nav
        aria-label="Navigasi utama"
        className="max-w-7xl mx-auto px-4 lg:px-12 h-14 lg:h-16 flex items-center justify-center lg:justify-between gap-8"
      >
        {/* Left Nav (Desktop) */}
        <div className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-current={activeView === 'home' ? 'page' : undefined}
            className={linkClass('home')}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigate('portfolio')}
            aria-current={activeView === 'portfolio' ? 'page' : undefined}
            className={linkClass('portfolio')}
          >
            Portfolio
          </button>
        </div>

        {/* Center Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="font-headline text-[17px] lg:text-[18px] font-bold tracking-[0.12em] uppercase text-primary hover:text-sage-olive-deep transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          {PROFILE.brandWordmark}
        </button>

        {/* Right Nav (Desktop) */}
        <div className="hidden lg:flex items-center gap-7">
          <button
            type="button"
            onClick={() => onNavigate('about')}
            aria-current={activeView === 'about' ? 'page' : undefined}
            className={linkClass('about')}
          >
            About
          </button>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            aria-current={activeView === 'contact' ? 'page' : undefined}
            className={linkClass('contact')}
          >
            Contact
          </button>
        </div>
      </nav>
    </header>
  );
}
