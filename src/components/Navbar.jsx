import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, FileText, Menu } from 'lucide-react';
import OverlayMenu from './OverlayMenu';
import { PORTFOLIO } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
      const pos = window.scrollY + 180;
      for (const item of [...NAV_ITEMS].reverse()) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= pos) {
          setActive(item.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-3 pt-3 sm:px-6 sm:pt-4">
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            scrolled
              ? 'border border-[#E2E8F0] bg-white/90 shadow-[0_8px_24px_-12px_rgba(10,37,64,0.14)] backdrop-blur-xl'
              : 'border border-[#E2E8F0]/80 bg-white/75 shadow-[0_4px_16px_-10px_rgba(10,37,64,0.08)] backdrop-blur-lg'
          }`}
        >
          <a href="#home" className="flex shrink-0 items-center group">
            <span className="font-display text-base font-bold tracking-tight text-[#0A2540] transition-colors group-hover:text-[#635BFF] sm:text-lg">
              {PORTFOLIO.shortName}
              <span className="text-[#635BFF]">.</span>
            </span>
          </a>

          <div className="isolate hidden lg:flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#F4F6F8] p-1">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#425466] hover:text-[#0A2540]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#635BFF] shadow-sm"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <a
              href={PORTFOLIO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] shadow-2xs transition-all hover:border-[#635BFF] hover:text-[#635BFF]"
            >
              <FileText className="h-3.5 w-3.5 text-[#635BFF]" />
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              className="stripe-btn hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0A2540] shadow-2xs transition-colors hover:border-[#635BFF] hover:text-[#635BFF] cursor-pointer lg:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={2.2} />
            </button>
          </div>
        </nav>
      </header>

      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
