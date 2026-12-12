import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';

interface NavbarProps {
  name: string;
  isDark: boolean;
  onToggleTheme: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ name, isDark, onToggleTheme }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F8F6]/92 dark:bg-[#121417]/92 backdrop-blur-md border-b border-[#202124]/10 dark:border-[#F1F2F0]/10">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#202124] dark:text-[#F1F2F0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B53]"
        >
          {name}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5F6368] dark:text-[#9BA1A8]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#243B53] dark:hover:border-[#9FB7D0] hover:text-[#202124] dark:hover:text-[#F1F2F0] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#243B53]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-10 w-10 inline-flex items-center justify-center rounded-md text-[#5F6368] dark:text-[#9BA1A8] hover:text-[#202124] dark:hover:text-[#F1F2F0] hover:bg-[#202124]/5 dark:hover:bg-[#F1F2F0]/10 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B53]"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="#resume"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6] hover:bg-[#1B2D40] dark:bg-[#2E4B68] dark:hover:bg-[#3A5C7E] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#243B53]"
          >
            View Resume
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden h-11 w-11 inline-flex items-center justify-center rounded-md text-[#202124] dark:text-[#F1F2F0] hover:bg-[#202124]/5 dark:hover:bg-[#F1F2F0]/10 transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="h-[2px] bg-[#243B53] dark:bg-[#9FB7D0] origin-left transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
      />

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#202124]/10 dark:border-[#F1F2F0]/10 bg-[#F8F8F6] dark:bg-[#121417] px-6 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3 text-base font-medium text-[#202124] dark:text-[#F1F2F0] border-b border-[#202124]/8 dark:border-[#F1F2F0]/8"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#resume"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center px-4 py-3 text-sm font-medium rounded-md bg-[#243B53] text-[#F8F8F6]"
            >
              View My Resume
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
