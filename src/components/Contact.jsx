import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Mail, Phone, Send, Github, Linkedin } from 'lucide-react';
import { PORTFOLIO } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore if clipboard blocked
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setStatus('Please fill in all fields.');
      return;
    }

    setStatus('Sending...');

    if (!PORTFOLIO.web3formsKey) {
      setTimeout(() => {
        setStatus('Message received in demo mode! Add VITE_WEB3FORMS_KEY in .env to receive real emails.');
        setForm({ name: '', email: '', message: '' });
      }, 600);
      return;
    }

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: PORTFOLIO.web3formsKey,
          from_name: form.name,
          email: form.email,
          message: form.message,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('Message sent successfully! I will reply soon.');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('Could not send message. Please email directly.');
      }
    } catch {
      setStatus('Network error. Please contact via email or phone.');
    }
  };

  return (
    <section
      id="contact"
      className="relative flex w-full scroll-mt-24 items-center overflow-hidden bg-transparent py-16 text-[#0A2540] sm:py-24"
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
            Contact
          </span>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="max-w-md text-base leading-relaxed text-[#425466]">
              Open to internships, freelance projects, and collaborations. Reach out
              anytime via email, phone, GitHub, or LinkedIn!
            </p>

          <div className="space-y-3">
            <div className="stripe-card flex items-center justify-between gap-3 rounded-xl px-4 py-3">
              <a
                href={`mailto:${PORTFOLIO.email}`}
                className="flex items-center gap-3 text-sm text-[#0A2540] hover:text-[#635BFF] truncate"
              >
                <Mail className="h-4 w-4 shrink-0 text-[#635BFF]" />
                <span className="truncate">{PORTFOLIO.email}</span>
              </a>
              <button
                onClick={copyEmail}
                aria-label="Copy email"
                className="text-[#425466] hover:text-[#635BFF] cursor-pointer"
              >
                {copiedEmail ? <Check className="h-4 w-4 text-[#635BFF]" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>

            <a
              href={PORTFOLIO.phoneHref}
              className="stripe-card flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-[#0A2540] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
            >
              <Phone className="h-4 w-4 shrink-0 text-[#635BFF]" />
              <span>{PORTFOLIO.phone}</span>
            </a>

            <div className="flex gap-3 pt-1">
              <a
                href={PORTFOLIO.github}
                target="_blank"
                rel="noreferrer"
                className="stripe-card flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-[#0A2540] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
              <a
                href={PORTFOLIO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="stripe-card flex flex-1 items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-[#0A2540] hover:border-[#635BFF] hover:text-[#635BFF] transition-colors"
              >
                <Linkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="stripe-card space-y-5 rounded-2xl p-7 shadow-[0_20px_50px_-24px_rgba(10,37,64,0.14)]"
        >
          <input
            type="text"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A2540] placeholder:text-[#64748B] focus:border-[#635BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#635BFF]/15"
          />
          <input
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A2540] placeholder:text-[#64748B] focus:border-[#635BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#635BFF]/15"
          />
          <textarea
            rows={5}
            placeholder="Explain your idea or message..."
            value={form.message}
            onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
            className="w-full resize-none rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A2540] placeholder:text-[#64748B] focus:border-[#635BFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#635BFF]/15"
          />

          {status && (
            <p className="rounded-lg border border-[#635BFF]/25 bg-[#635BFF]/8 px-4 py-2.5 text-xs text-[#0A2540]">
              {status}
            </p>
          )}

          <button
            type="submit"
            className="stripe-btn flex w-full items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold cursor-pointer"
          >
            <Send className="h-4 w-4" /> Send Message
          </button>
        </motion.form>
        </div>
      </div>
    </section>
  );
}
