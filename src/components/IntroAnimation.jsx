import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GREETINGS = [
  { text: 'Hello', delay: 800 },
  { text: 'नमस्ते', delay: 750 },
  { text: 'Welcome', delay: 900 },
  { text: 'Developer', delay: 900 },
  { text: 'Priyanshu', delay: 1300 },
];

export default function IntroAnimation({ onFinish }) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const wait = GREETINGS[index].delay;
    if (index < GREETINGS.length - 1) {
      const id = setTimeout(() => setIndex((i) => i + 1), wait);
      return () => clearTimeout(id);
    }
    const end = setTimeout(() => setVisible(false), wait);
    return () => clearTimeout(end);
  }, [index]);

  return (
    <AnimatePresence onExitComplete={onFinish}>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
          }}
          className="stripe-mesh-bg fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden px-6 text-[#0A2540]"
        >
          {/* Match site hexagonal honeycomb backdrop */}
          <div
            aria-hidden="true"
            className="geometry-gradient-layer pointer-events-none fixed inset-0"
          />

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#635BFF]/25 bg-white/85 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#635BFF] shadow-2xs backdrop-blur-xs sm:mb-5 sm:px-4 sm:py-1.5 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#635BFF]" />
              Portfolio
            </span>

            <div className="flex min-h-[3.25rem] items-center justify-center sm:min-h-[4.5rem] md:min-h-[6rem]">
              <AnimatePresence mode="wait">
                <motion.h1
                  key={index}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.25 }}
                  className={`font-display text-3xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl ${
                    index === GREETINGS.length - 1
                      ? 'text-gradient-bright'
                      : 'text-[#0A2540]'
                  }`}
                >
                  {GREETINGS[index].text}
                </motion.h1>
              </AnimatePresence>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setVisible(false)}
            className="absolute right-5 bottom-5 z-10 rounded-full border border-[#E2E8F0] bg-white/85 px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#425466] shadow-2xs backdrop-blur-xs transition-colors hover:border-[#635BFF] hover:text-[#635BFF] cursor-pointer sm:right-8 sm:bottom-8 sm:px-4 sm:text-[11px]"
          >
            Skip &rarr;
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
