import { Home, Terminal, IdCard, Mail } from 'lucide-react';
import type { ViewId } from '../data/portfolioData';

interface MobileBottomNavProps {
  activeView: ViewId;
  onNavigate: (view: ViewId) => void;
}

const ITEMS: Array<{ id: ViewId; label: string; Icon: typeof Home }> = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'portfolio', label: 'Portfolio', Icon: Terminal },
  { id: 'about', label: 'About', Icon: IdCard },
  { id: 'contact', label: 'Contact', Icon: Mail },
];

export function MobileBottomNav({ activeView, onNavigate }: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 h-16 bg-pure-alabaster border-t border-outline-subtle z-40 px-4 flex items-center justify-around no-print"
    >
      {ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeView === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onNavigate(id)}
            aria-label={label}
            aria-current={isActive ? 'page' : undefined}
            className={`min-w-[64px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              isActive ? 'text-primary' : 'text-muted-slate hover:text-deep-ink'
            }`}
          >
            <Icon className="w-5 h-5" strokeWidth={isActive ? 2.2 : 1.75} aria-hidden="true" />
            <span className="font-label text-[12px] font-medium leading-4 whitespace-nowrap">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
