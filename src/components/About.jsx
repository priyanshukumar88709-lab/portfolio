import { motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  GraduationCap,
  MapPin,
  Sparkles,
  Code2,
  Layers,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const CERTIFICATIONS = [
  { title: 'Generative AI Certification', issuer: 'NASSCOM', year: '2025' },
  { title: 'Frontend Developer Certification', issuer: 'Coursera', year: '2025' },
];

const HIGHLIGHTS = [
  'Responsive UI with React & Tailwind CSS',
  'RESTful APIs using Node.js & Express',
  'MongoDB Schema & Data Persistence',
  'Clean Component Architecture',
];

const STATS = [
  { value: '7+', label: 'Core Technologies', icon: Code2 },
  { value: 'MERN', label: 'Primary Stack', icon: Layers },
  { value: 'BCA', label: 'Currently Pursuing', icon: GraduationCap },
  { value: 'Open', label: 'For Internships', icon: Sparkles },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative flex w-full scroll-mt-24 items-center bg-transparent py-16 text-[#0A2540] sm:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex justify-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#635BFF]/25 bg-white/85 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#635BFF] shadow-2xs backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
            About Me
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="stripe-card flex flex-col gap-6 rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-3">
              <p className="text-base font-semibold leading-relaxed text-[#0A2540] sm:text-lg">
                Hi, I&apos;m {PORTFOLIO.name} — building clean, responsive, and modern web applications from frontend to backend.
              </p>
              <p className="text-sm leading-relaxed text-[#425466] sm:text-[15px]">
                {PORTFOLIO.about.intro} {PORTFOLIO.about.extra}
              </p>
            </div>

            <div className="border-t border-[#E2E8F0] pt-5">
              <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#635BFF]">
                Core Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {PORTFOLIO.skills.map((s) => (
                  <span
                    key={s.key}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1 font-mono text-xs font-medium text-[#0A2540]"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-[#E2E8F0] pt-5">
              <div className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#635BFF]">
                Certifications
              </div>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
                  >
                    <Award className="mt-0.5 h-4 w-4 shrink-0 text-[#635BFF]" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold leading-snug text-[#0A2540]">
                        {cert.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-[#425466]">
                        {cert.issuer} &bull; {cert.year}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto grid grid-cols-1 gap-3 border-t border-[#E2E8F0] pt-5 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-snug text-[#0A2540]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#635BFF]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Education + 2x2 Stats Stack */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="stripe-card rounded-2xl p-6"
            >
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#635BFF]/10 text-[#635BFF]">
                  <GraduationCap className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full border border-[#635BFF]/20 bg-[#635BFF]/8 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    Education
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#0A2540]">
                    {PORTFOLIO.degree}
                  </h3>
                  <p className="mt-1 text-sm text-[#425466]">
                    {PORTFOLIO.university}
                  </p>
                  <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs text-[#425466]">
                    <MapPin className="h-3.5 w-3.5 text-[#635BFF]" />
                    {PORTFOLIO.location}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-[#E2E8F0] pt-4">
                {PORTFOLIO.education.slice(1).map((edu) => (
                  <div
                    key={edu.level}
                    className="flex items-start justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#0A2540]">
                        {edu.title}
                      </div>
                      <div className="mt-0.5 text-[11px] leading-snug text-[#425466]">
                        {edu.institution}
                      </div>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#635BFF]/20 bg-white px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#635BFF]">
                      {edu.score}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <div className="grid flex-1 grid-cols-2 gap-4">
              {STATS.map(({ value, label, icon: Icon }, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.05 }}
                  className="stripe-card flex flex-col justify-between rounded-2xl p-5 transition-colors hover:border-[#635BFF]/50"
                >
                  <Icon className="h-4 w-4 text-[#635BFF]" />
                  <div className="mt-4">
                    <div className="font-display text-2xl font-bold text-[#0A2540]">
                      {value}
                    </div>
                    <div className="text-xs text-[#425466]">{label}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
