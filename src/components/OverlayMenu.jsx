import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Download,
  FolderKanban,
  Home,
  Mail,
  MessageSquareQuote,
  User,
  X,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const LINKS = [
  { label: 'Home', href: '#home', icon: Home },
  { label: 'About', href: '#about', icon: User },
  { label: 'Skills', href: '#skills', icon: Code2 },
  { label: 'Projects', href: '#projects', icon: FolderKanban },
  { label: 'Experience', href: '#experience', icon: Briefcase },
  { label: 'Testimonials', href: '#testimonials', icon: MessageSquareQuote },
  { label: 'Contact', href: '#contact', icon: Mail },
];

export default function OverlayMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const origin =
    typeof window !== 'undefined' && window.innerWidth < 1024
      ? '92% 6%'
      : '50% 6%';

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          initial={{ clipPath: `circle(0% at ${origin})` }}
          animate={{ clipPath: `circle(150% at ${origin})` }}
          exit={{ clipPath: `circle(0% at ${origin})` }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="stripe-mesh-bg fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto px-6 py-20"
        >
          <div
            aria-hidden="true"
            className="geometry-gradient-layer pointer-events-none fixed inset-0"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="fixed top-4 right-5 z-20 flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#0A2540] shadow-xs transition-colors hover:border-[#635BFF] hover:text-[#635BFF] cursor-pointer sm:top-5 sm:right-7"
          >
            <X className="h-5 w-5" />
          </button>

          <nav aria-label="Overlay navigation" className="relative z-10 w-full max-w-xs">
            <ul className="flex flex-col gap-2.5">
              {LINKS.map(({ label, href, icon: Icon }, idx) => (
                <motion.li
                  key={label}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.14 + idx * 0.045 }}
                >
                  <a
                    href={href}
                    onClick={onClose}
                    className="stripe-card group flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold text-[#0A2540] transition-all hover:border-[#635BFF]/60 hover:text-[#635BFF]"
                  >
                    <span className="flex items-center gap-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#635BFF]/8 text-[#635BFF] transition-colors group-hover:bg-[#635BFF] group-hover:text-white">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-display">{label}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#94A3B8] transition-colors group-hover:text-[#635BFF]" />
                  </a>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href={PORTFOLIO.resumeUrl}
              download="Priyanshu_Kumar_Resume.pdf"
              onClick={onClose}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42 }}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-[#635BFF]/30 bg-white py-3 text-sm font-semibold text-[#0A2540] shadow-xs transition-colors hover:border-[#635BFF] hover:text-[#635BFF]"
            >
              <Download className="h-4 w-4 text-[#635BFF]" />
              <span>Download Resume</span>
            </motion.a>

            <motion.a
              href="#contact"
              onClick={onClose}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.46 }}
              className="stripe-btn mt-3 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-4 w-4" />
            </motion.a>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
