import { motion } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolioData';

/** Authentic official brand-color SVG icons for each skill */
function SkillSvg({ k }) {
  const cls = 'h-10 w-10 shrink-0';
  switch (k) {
    case 'html':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-label="HTML5">
          <path d="M5 3h22l-2 22.5L16 28l-9-2.5z" fill="#E34F26" />
          <path d="M16 5h9l-1.6 18.8L16 26z" fill="#EF652A" />
          <path
            d="M16 12.2h-4.5l-.3-3.1H16V6.2H8.2l.8 8.9H16zm0 7.9l-3.4-.9-.2-2.5H9.5l.4 4.8 6.1 1.7z"
            fill="#EBEBEB"
          />
          <path
            d="M16 12.2v2.9h3.9l-.4 4.1-3.5.9v3l6.1-1.7.8-9.2H16zm0-6v2.9h7.5l.3-2.9H16z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-label="CSS3">
          <path d="M5 3h22l-2 22.5L16 28l-9-2.5z" fill="#1572B6" />
          <path d="M16 5h9l-1.6 18.8L16 26z" fill="#33A9DC" />
          <path
            d="M8.3 6.2H16v2.9H8.6zm.6 6H16v2.9H9.2zm.5 4.5h2.9l.2 2.5 3.5 1v3l-6.1-1.7z"
            fill="#EBEBEB"
          />
          <path
            d="M16 6.2h7.7l-.8 8.9-.5 6.3-6.4 1.8v-3l3.7-1 .4-4.1H16v-2.9h4.3l.3-3.1H16z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'js':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-label="JavaScript">
          <rect x="3" y="3" width="26" height="26" rx="4" fill="#F7DF1E" />
          <text
            x="26.5"
            y="25.2"
            textAnchor="end"
            fill="#1A1A1A"
            fontFamily="Poppins, Inter, system-ui, sans-serif"
            fontWeight="800"
            fontSize="13.5"
            letterSpacing="-0.5"
          >
            JS
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className={cls} aria-label="Tailwind CSS">
          <path
            fill="#06B6D4"
            d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zm-5 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z"
          />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={cls} fill="none" aria-label="React">
          <circle cx="16" cy="16" r="2.9" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12.5" ry="4.9" stroke="#61DAFB" strokeWidth="2.1" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.9"
            stroke="#61DAFB"
            strokeWidth="2.1"
            transform="rotate(60 16 16)"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.5"
            ry="4.9"
            stroke="#61DAFB"
            strokeWidth="2.1"
            transform="rotate(120 16 16)"
          />
        </svg>
      );
    case 'node':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-label="Node.js">
          <path d="M16 2.8L27.5 9.4v13.2L16 29.2 4.5 22.6V9.4z" fill="#5FA04E" />
          <path d="M16 2.8L4.5 9.4v13.2L16 29.2z" fill="#417E38" />
          <path
            d="M12 20.5v-9l8 9v-9"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mongo':
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-label="MongoDB">
          <path
            d="M16 2.8C11.9 8.1 8.8 12.1 8.8 17.5c0 4.4 2.7 7.6 6.7 8.9l.5 2.7V2.8z"
            fill="#47A248"
          />
          <path
            d="M16 2.8c4.1 5.3 7.2 9.3 7.2 14.7 0 4.4-2.7 7.6-6.7 8.9l-.5 2.7V2.8z"
            fill="#58AA50"
          />
          <path d="M16 12v14.6" stroke="#E2ECE2" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M15.4 26.3h1.2l-.2 2.9h-.8z" fill="#B8C4C2" />
        </svg>
      );
    default:
      return null;
  }
}

export default function Skills() {
  const halfTrack = [...PORTFOLIO.skills, ...PORTFOLIO.skills];

  return (
    <section
      id="skills"
      className="relative flex w-full scroll-mt-24 flex-col items-center justify-center overflow-hidden bg-transparent py-16 text-[#0A2540] sm:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.4 }}
        className="mb-10 flex justify-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-[#635BFF]/25 bg-white/85 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#635BFF] shadow-2xs backdrop-blur-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
          My Skills
        </span>
      </motion.div>

      <div className="skills-marquee-mask relative w-full overflow-hidden py-4">
        <div className="animate-skills-rtl">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex shrink-0 items-center gap-6 pr-6"
            >
              {halfTrack.map((skill, i) => (
                <div
                  key={`${copy}-${skill.key}-${i}`}
                  className="stripe-card group flex min-w-[138px] shrink-0 flex-col items-center gap-3 rounded-2xl px-6 py-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#635BFF] hover:shadow-[0_14px_30px_-14px_rgba(99,91,255,0.28)]"
                >
                  <SkillSvg k={skill.key} />
                  <span className="whitespace-nowrap text-sm font-semibold text-[#0A2540] transition-colors group-hover:text-[#635BFF]">
                    {skill.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
