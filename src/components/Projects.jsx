import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const FILTERS = ['All', 'Full-Stack', 'Frontend'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);

  const visible =
    filter === 'All'
      ? PORTFOLIO.projects
      : PORTFOLIO.projects.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="relative flex w-full scroll-mt-24 flex-col justify-center bg-transparent py-16 text-[#0A2540] sm:py-24"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        {/* Centered Pill Header + Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex flex-col items-center gap-5"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#635BFF]/25 bg-white/85 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#635BFF] shadow-2xs backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
            Projects
          </span>

          <div className="isolate inline-flex w-fit items-center gap-1 rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
            {FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active ? 'text-white' : 'text-[#425466] hover:text-[#0A2540]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projectFilterPill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full bg-[#635BFF]"
                    />
                  )}
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* All Visible Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, idx) => (
            <motion.article
              key={project.title}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="stripe-card group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 hover:-translate-y-1 hover:border-[#635BFF]/50 hover:shadow-[0_18px_38px_-18px_rgba(10,37,64,0.16)]"
            >
              {/* Clean Light Mini UI Preview */}
              <div
                onClick={() => setSelected(project)}
                className="relative cursor-pointer border-b border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFC] via-[#EEF2FF] to-[#E6ECFF] p-5"
              >
                <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs transition-transform duration-300 group-hover:scale-[1.02]">
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#635BFF]" />
                      <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
                      <span className="h-2 w-2 rounded-full bg-[#CBD5E1]" />
                    </div>
                    <span className="font-mono text-[10px] text-[#64748B]">
                      {project.year}
                    </span>
                  </div>
                  <div className="mt-4 h-1 w-10 rounded-full bg-[#635BFF]" />
                  <div className="mt-2 font-display text-sm font-bold text-[#0A2540] truncate">
                    {project.title}
                  </div>
                  <div className="mt-2 flex gap-1.5">
                    <span className="h-1.5 w-12 rounded-full bg-[#E2E8F0]" />
                    <span className="h-1.5 w-8 rounded-full bg-[#EEF2FF]" />
                  </div>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full border border-[#635BFF]/20 bg-[#635BFF]/8 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#64748B]">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-[#0A2540] group-hover:text-[#635BFF] transition-colors">
                  {project.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#425466]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#425466]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#635BFF] hover:text-[#5248E6] cursor-pointer"
                  >
                    <Layers className="h-3.5 w-3.5" />
                    Details
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="GitHub repository"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#425466] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                    >
                      <Github className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl.startsWith('#') ? undefined : '_blank'}
                      rel={project.liveUrl.startsWith('#') ? undefined : 'noreferrer'}
                      aria-label="Live preview"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#425466] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Clean Details Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/35 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="stripe-card w-full max-w-lg rounded-2xl p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block rounded-full border border-[#635BFF]/20 bg-[#635BFF]/8 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#635BFF]">
                    {selected.category} &bull; {selected.year}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0A2540]">
                    {selected.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close modal"
                  className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#425466] hover:border-[#635BFF] hover:text-[#635BFF] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#425466]">
                {selected.summary}
              </p>

              <div className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4">
                <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#635BFF]">
                  Stack &amp; Highlights
                </div>
                <ul className="space-y-1.5">
                  <li className="flex items-center gap-2 text-sm text-[#0A2540]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#635BFF]" />
                    Responsive mobile-first UI built with clean components
                  </li>
                  <li className="flex items-center gap-2 text-sm text-[#0A2540]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#635BFF]" />
                    Built using {selected.tech.join(', ')}
                  </li>
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-5">
                <a
                  href={selected.liveUrl}
                  target={selected.liveUrl.startsWith('#') ? undefined : '_blank'}
                  rel={selected.liveUrl.startsWith('#') ? undefined : 'noreferrer'}
                  onClick={() => {
                    if (selected.liveUrl.startsWith('#')) setSelected(null);
                  }}
                  className="stripe-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                >
                  <ExternalLink className="h-3.5 w-3.5" /> Live Preview
                </a>
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-5 py-2.5 text-xs font-semibold text-[#0A2540] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
                >
                  <Github className="h-3.5 w-3.5" /> Source Code
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
