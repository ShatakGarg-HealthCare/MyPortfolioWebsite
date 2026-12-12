import { ArrowUp, Lock } from 'lucide-react';

interface FooterProps {
  name: string;
  onOpenAdmin: () => void;
}

export function Footer({ name, onOpenAdmin }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#202124]/12 dark:border-[#F1F2F0]/12 bg-[#F2F2EE] dark:bg-[#0E1013]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#5F6368] dark:text-[#9BA1A8]">
        <div>
          <p className="font-display text-sm font-semibold text-[#202124] dark:text-[#F1F2F0]">
            {name}
          </p>
          <p className="mt-1">
            © {new Date().getFullYear()} {name}. Hospital Administration &amp; Healthcare Management Portfolio.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a href="#about" className="hover:text-[#202124] dark:hover:text-[#F1F2F0] transition-colors">
            About
          </a>
          <a href="#experience" className="hover:text-[#202124] dark:hover:text-[#F1F2F0] transition-colors">
            Experience
          </a>
          <a href="#projects" className="hover:text-[#202124] dark:hover:text-[#F1F2F0] transition-colors">
            Projects
          </a>
          <a href="#resume" className="hover:text-[#202124] dark:hover:text-[#F1F2F0] transition-colors">
            Resume
          </a>

          <button
            type="button"
            onClick={onOpenAdmin}
            className="inline-flex items-center gap-1.5 hover:text-[#202124] dark:hover:text-[#F1F2F0] transition-colors"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin</span>
          </button>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#202124]/15 dark:border-[#F1F2F0]/15 text-[#202124] dark:text-[#F1F2F0] hover:border-[#243B53] dark:hover:border-[#9FB7D0] transition-colors"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>Top</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
