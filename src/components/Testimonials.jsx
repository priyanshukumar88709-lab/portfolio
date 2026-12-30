import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

export default function Testimonials() {
  return (
    <section
      id="testimonials"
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
            Testimonials
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {PORTFOLIO.testimonials.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="stripe-card rounded-2xl p-7"
            >
              <Quote className="h-6 w-6 text-[#635BFF]" />
              <p className="mt-4 text-base leading-relaxed text-[#0A2540]">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                <div className="font-display text-sm font-bold text-[#0A2540]">
                  {t.name}
                </div>
                <div className="text-xs font-medium text-[#635BFF]">{t.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
