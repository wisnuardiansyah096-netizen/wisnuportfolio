interface FooterProps {
  items: string[];
  className?: string;
}

export function Footer({ items, className = '' }: FooterProps) {
  return (
    <footer
      className={`w-full bg-obsidian-charcoal text-on-obsidian-charcoal shrink-0 py-3.5 px-6 no-print ${className}`}
    >
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-x-6 gap-y-1.5">
        {items.map((item) => (
          <span
            key={item}
            className="font-label text-[12px] font-medium tracking-[0.02em] text-charcoal-muted whitespace-nowrap"
          >
            {item}
          </span>
        ))}
      </div>
    </footer>
  );
}
