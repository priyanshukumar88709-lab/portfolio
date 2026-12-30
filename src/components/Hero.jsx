import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Code2,
  Download,
  Eye,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Terminal,
} from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

const MOCKUP_TABS = [
  { id: 'code', label: 'developer.jsx', icon: Code2 },
  { id: 'preview', label: 'Preview', icon: Eye },
  { id: 'api', label: 'API', icon: Terminal },
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [subIdx, setSubIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [tab, setTab] = useState('code');

  useEffect(() => {
    const current = PORTFOLIO.roles[roleIdx];
    const delay = deleting ? 42 : 70;

    const timer = setTimeout(() => {
      if (!deleting && subIdx < current.length) {
        setSubIdx((v) => v + 1);
      } else if (!deleting && subIdx === current.length) {
        setTimeout(() => setDeleting(true), 1200);
      } else if (deleting && subIdx > 0) {
        setSubIdx((v) => v - 1);
      } else {
        setDeleting(false);
        setRoleIdx((p) => (p + 1) % PORTFOLIO.roles.length);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [subIdx, deleting, roleIdx]);

  return (
    <section
      id="home"
      className="relative flex min-h-screen w-full scroll-mt-24 items-center bg-transparent pt-28 pb-16 sm:pt-32 sm:pb-20"
    >
      <div className="relative z-10 mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left — Sharp Clear Copy & CTAs */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-[#635BFF] shadow-xs"
          >
            <span className="h-2 w-2 rounded-full bg-[#635BFF] animate-pulse" />
            <span>{PORTFOLIO.roles[roleIdx].slice(0, subIdx)}</span>
            <span className="animate-caret inline-block h-[1em] w-[1.5px] bg-[#635BFF] align-middle" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="font-display text-3xl font-bold leading-[1.12] tracking-tight text-[#0A2540] sm:text-5xl xl:text-6xl"
          >
            Hello, I&apos;m
            <br />
            <span className="text-gradient-bright">{PORTFOLIO.name}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.14, duration: 0.5 }}
            className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#425466] sm:mt-5 sm:text-base lg:mx-0"
          >
            {PORTFOLIO.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5 lg:justify-start"
          >
            <a
              href="#projects"
              className="stripe-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              View My Work
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={PORTFOLIO.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#635BFF]/30 bg-white px-5 py-3 text-sm font-semibold text-[#0A2540] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#635BFF] hover:text-[#635BFF]"
            >
              <FileText className="h-4 w-4 text-[#635BFF]" />
              <span>Resume</span>
            </a>
            <a
              href={PORTFOLIO.resumeUrl}
              download="Priyanshu_Kumar_Resume.pdf"
              aria-label="Download Resume PDF"
              title="Download Resume PDF"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#425466] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#635BFF] hover:text-[#635BFF]"
            >
              <Download className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.36 }}
            className="mt-8 flex items-center justify-center gap-3 lg:justify-start"
          >
            {[
              { icon: Github, href: PORTFOLIO.github, label: 'GitHub' },
              { icon: Linkedin, href: PORTFOLIO.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${PORTFOLIO.email}`, label: 'Email' },
              { icon: Phone, href: PORTFOLIO.phoneHref, label: 'Phone' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target={label === 'GitHub' || label === 'LinkedIn' ? '_blank' : undefined}
                rel={label === 'GitHub' || label === 'LinkedIn' ? 'noreferrer' : undefined}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#425466] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#635BFF] hover:text-[#635BFF]"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right — Interactive Tabbed Code / Preview / API Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.16 }}
          className="lg:col-span-6"
        >
          <div className="stripe-card overflow-hidden rounded-2xl shadow-[0_24px_56px_-22px_rgba(10,37,64,0.16)]">
            {/* Mockup Toolbar + Interactive Tabs */}
            <div className="flex items-center justify-center gap-3 border-b border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2.5 sm:justify-between sm:px-4 sm:py-3">
              <div className="hidden items-center gap-1.5 sm:flex">
                <span className="h-2.5 w-2.5 rounded-full bg-[#635BFF]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#38BDF8]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#CBD5E1]" />
              </div>

              <div className="isolate flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white p-0.5">
                {MOCKUP_TABS.map(({ id, label, icon: Icon }) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`relative inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[10px] font-medium transition-colors cursor-pointer sm:px-2.5 sm:text-[11px] ${
                        active ? 'text-white' : 'text-[#425466] hover:text-[#0A2540]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="heroMockupTab"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 -z-10 rounded-md bg-[#635BFF]"
                        />
                      )}
                      <Icon className="h-3 w-3 shrink-0" />
                      <span className="whitespace-nowrap">{label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Tab Content */}
            <div className="min-h-[260px] bg-white p-4 sm:min-h-[290px] sm:p-6">
              <AnimatePresence mode="wait">
                {tab === 'code' && (
                  <motion.pre
                    key="code"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-x-auto font-mono text-[11.5px] leading-relaxed text-[#0A2540] sm:text-[13px]"
                  >
                    <code>
                      <span className="text-[#635BFF] font-semibold">const</span>{' '}
                      <span className="font-semibold">developer</span> = {'{\n'}
                      {'  '}name: <span className="text-[#0284C7]">&quot;Priyanshu Kumar&quot;</span>,{'\n'}
                      {'  '}degree: <span className="text-[#0284C7]">&quot;BCA (Pursuing)&quot;</span>,{'\n'}
                      {'  '}university: <span className="text-[#0284C7]">&quot;SGVU Jaipur&quot;</span>,{'\n'}
                      {'  '}stack: [{'\n'}
                      {'    '}<span className="text-[#425466]">&quot;HTML5&quot;</span>, <span className="text-[#425466]">&quot;CSS3&quot;</span>, <span className="text-[#425466]">&quot;JavaScript&quot;</span>,{'\n'}
                      {'    '}<span className="text-[#425466]">&quot;Tailwind CSS&quot;</span>, <span className="text-[#425466]">&quot;React&quot;</span>,{'\n'}
                      {'    '}<span className="text-[#425466]">&quot;Node.js&quot;</span>, <span className="text-[#425466]">&quot;MongoDB&quot;</span>{'\n'}
                      {'  '}],{'\n'}
                      {'  '}available: <span className="text-[#635BFF] font-semibold">true</span>{'\n'}
                      {'};'}
                    </code>
                  </motion.pre>
                )}

                {tab === 'preview' && (
                  <motion.div
                    key="preview"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-5"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0A2540] font-display text-xl font-bold text-white">
                        PK<span className="text-[#635BFF]">.</span>
                      </div>
                      <div>
                        <div className="font-display text-lg font-bold text-[#0A2540]">
                          {PORTFOLIO.name}
                        </div>
                        <div className="text-xs text-[#425466]">
                          {PORTFOLIO.degree} &bull; SGVU Jaipur
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        { label: 'Frontend', val: 'React + TW' },
                        { label: 'Backend', val: 'Node.js' },
                        { label: 'Database', val: 'MongoDB' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3"
                        >
                          <div className="font-mono text-[10px] uppercase tracking-wider text-[#425466]">
                            {item.label}
                          </div>
                          <div className="mt-1 text-xs font-bold text-[#0A2540]">
                            {item.val}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-[#635BFF]/20 bg-[#635BFF]/8 px-4 py-3 text-xs">
                      <span className="font-medium text-[#0A2540]">
                        {PORTFOLIO.availability}
                      </span>
                      <span className="font-mono font-semibold text-[#635BFF]">
                        Jaipur, IN
                      </span>
                    </div>
                  </motion.div>
                )}

                {tab === 'api' && (
                  <motion.div
                    key="api"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-3 font-mono text-xs"
                  >
                    <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2">
                      <span className="text-[#0A2540]">
                        <span className="font-bold text-[#635BFF]">GET</span> /api/developer
                      </span>
                      <span className="rounded bg-[#635BFF]/12 px-2 py-0.5 text-[10px] font-semibold text-[#635BFF]">
                        200 OK
                      </span>
                    </div>
                    <pre className="overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 leading-relaxed text-[#0A2540]">
{`{
  "name": "Priyanshu Kumar",
  "location": "Jaipur, Rajasthan",
  "email": "${PORTFOLIO.email}",
  "phone": "${PORTFOLIO.phone}",
  "skills": 7,
  "openToWork": true
}`}
                    </pre>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
