import { motion } from 'framer-motion';
import { PORTFOLIO } from '../data/portfolioData';

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative w-full scroll-mt-24 bg-transparent py-16 text-[#0A2540] sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4 }}
          className="mb-10 flex justify-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#635BFF]/25 bg-white/85 px-4 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#635BFF] shadow-2xs backdrop-blur-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
            Experience
          </span>
        </motion.div>

        <div className="relative ml-2 space-y-6 border-l-2 border-[#E2E8F0] pl-6 sm:ml-0 sm:pl-8">
          {[
            {
              role: PORTFOLIO.education[0].title,
              company: PORTFOLIO.education[0].institution,
              period: PORTFOLIO.education[0].score,
              description: PORTFOLIO.education[0].description,
            },
            ...PORTFOLIO.experience,
            ...PORTFOLIO.education.slice(1).map((e) => ({
              role: e.title,
              company: e.institution,
              period: e.score,
              description: e.description,
            })),
          ].map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.08, duration: 0.45 }}
              viewport={{ once: true }}
              className="stripe-card relative rounded-2xl p-5 transition-colors hover:border-[#635BFF]/50 sm:p-6"
            >
              <span className="absolute -left-[32px] top-6 h-3.5 w-3.5 rounded-full bg-[#635BFF] ring-4 ring-[#F4F6F8] sm:-left-[40px] sm:top-7" />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-[#0A2540]">
                  {item.role}
                </h3>
                <span className="rounded-full border border-[#635BFF]/20 bg-[#635BFF]/10 px-3 py-0.5 font-mono text-xs text-[#635BFF] font-medium">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-sm font-semibold text-[#425466]">
                {item.company}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#425466]">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
