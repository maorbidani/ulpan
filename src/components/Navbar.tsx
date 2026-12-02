import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  onStartMatcher: () => void;
}

const NAV_ITEMS = [
  { href: '#showcase', label: 'דוגמאות שמע' },
  { href: '#services', label: 'מסלולים' },
  { href: '#matcher', label: 'התאמת שיר' },
  { href: '#contact', label: 'יצירת קשר' },
];

export function Navbar({ onStartMatcher }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#08070C]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl font-extrabold tracking-tight text-[#F7F4FA] whitespace-nowrap shrink-0 transition-colors hover:text-[#E5B85C]"
        >
          Adigal Studio
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav aria-label="ניווט ראשי" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#B3ACC2]">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F7F4FA] hover:underline hover:decoration-[#E5B85C] hover:underline-offset-8"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + Mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartMatcher();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#E5B85C] px-4 py-2 text-sm font-bold text-[#08070C] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#F0C975]"
          >
            בואו נתאים לכם שיר
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'סגור תפריט' : 'פתח תפריט'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 text-[#F7F4FA] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#0F0B17] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#F7F4FA] transition-colors hover:bg-white/[0.05]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onStartMatcher();
              }}
              className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[#E5B85C] px-4 py-3 text-sm font-bold text-[#08070C] transition-colors hover:bg-[#F0C975]"
            >
              בואו נתאים לכם שיר
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
