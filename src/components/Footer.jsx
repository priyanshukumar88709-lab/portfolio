import {
  ArrowUp,
  ArrowUpRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const STACK_ITEMS = [
  'HTML5 & CSS3',
  'JavaScript (ES6+)',
  'Tailwind CSS',
  'React.js',
  'Node.js',
  'MongoDB',
];

const CONNECT_LINKS = [
  {
    label: 'GitHub',
    value: 'priyanshukumar88709-lab',
    href: PORTFOLIO.github,
    icon: Github,
    external: true,
  },
  {
    label: 'LinkedIn',
    value: 'in/priyanshu-kumar',
    href: PORTFOLIO.linkedin,
    icon: Linkedin,
    external: true,
  },
  {
    label: 'Email',
    value: PORTFOLIO.email,
    href: `mailto:${PORTFOLIO.email}`,
    icon: Mail,
    external: false,
  },
  {
    label: 'Phone',
    value: PORTFOLIO.phone,
    href: PORTFOLIO.phoneHref,
    icon: Phone,
    external: false,
  },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-[#E2E8F0] bg-white/80 backdrop-blur-md text-[#0A2540]">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#635BFF]/40 to-transparent" />

      <div className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6 sm:pt-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Availability & CTA */}
          <div className="lg:col-span-4 space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#635BFF]/20 bg-[#635BFF]/8 px-3 py-1 font-mono text-[11px] font-semibold text-[#635BFF]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
              {PORTFOLIO.availability}
            </span>

            <p className="max-w-xs text-sm leading-relaxed text-[#425466]">
              Focused on crafting clean, responsive interfaces and reliable MERN
              stack applications.
            </p>

            <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#425466]">
              <MapPin className="h-3.5 w-3.5 text-[#635BFF]" />
              <span>{PORTFOLIO.location}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={`mailto:${PORTFOLIO.email}`}
                className="stripe-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Start a Conversation</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={PORTFOLIO.resumeUrl}
                download="Priyanshu_Kumar_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-xs font-semibold text-[#0A2540] transition-colors hover:border-[#635BFF] hover:bg-white hover:text-[#635BFF]"
              >
                <Download className="h-3.5 w-3.5 text-[#635BFF]" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A2540]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="text-sm text-[#425466] transition-colors hover:text-[#635BFF]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Core Stack */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A2540]">
              Core Stack
            </h3>
            <ul className="mt-4 space-y-2.5">
              {STACK_ITEMS.map((item) => (
                <li key={item}>
                  <a
                    href="#skills"
                    className="text-sm text-[#425466] transition-colors hover:text-[#635BFF]"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0A2540]">
              Connect
            </h3>
            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {CONNECT_LINKS.map(({ label, value, href, icon: Icon, external }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                  aria-label={label}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5 transition-all duration-200 hover:border-[#635BFF]/55 hover:bg-white"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#635BFF] ring-1 ring-[#E2E8F0] transition-colors group-hover:bg-[#635BFF] group-hover:text-white group-hover:ring-[#635BFF]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[#0A2540] group-hover:text-[#635BFF]">
                        {label}
                      </div>
                      <div className="truncate font-mono text-[10px] text-[#64748B]">
                        {value}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#94A3B8] transition-colors group-hover:text-[#635BFF]" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Utility Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-xs text-[#425466] sm:flex-row">
          <p>&copy; {new Date().getFullYear()} All rights reserved.</p>

          <div className="flex items-center gap-4">
            <span className="hidden font-mono text-[11px] text-[#64748B] sm:inline">
              React &bull; Tailwind CSS &bull; Framer Motion
            </span>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-1.5 text-xs font-semibold text-[#0A2540] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#635BFF]/60 hover:bg-white hover:text-[#635BFF]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
