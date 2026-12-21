import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Clock, Copy, Headphones } from 'lucide-react';

const EMAIL = 'dzikrahrhamadhan28@gmail.com';

const SPRING = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export function LivingWidgets() {
  const [timeStr, setTimeStr] = useState('--:--:--');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const tick = () => {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          timeZone: 'Asia/Jakarta',
        }).format(now);
        setTimeStr(formatted);
      } catch {
        setTimeStr('12:00:00');
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      // ignore clipboard fallback
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="about" className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* 1. Live Jakarta Time Widget */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.15 }}
          transition={SPRING}
          className="flex flex-col justify-between rounded-[20px] border border-[#EAEAEA] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-colors hover:border-[#D4D4D8]"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#8E8E93] uppercase">
              <Clock className="h-3.5 w-3.5" />
              Jakarta, ID
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F4F5] px-2.5 py-0.5 font-mono-tech text-[10px] text-[#111111]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
              WIB
            </span>
          </div>

          <div className="mt-5">
            <div className="font-mono-tech text-2xl font-semibold tracking-tight text-[#111111] tabular-nums sm:text-3xl">
              {timeStr}
            </div>
            <p className="mt-1 text-xs text-[#666666]">Local studio time (UTC+7)</p>
          </div>
        </motion.div>

        {/* 2. Now Building / Audio Vibe Widget (Dynamic Island Inspired) */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ ...SPRING, delay: 0.06 }}
          className="flex flex-col justify-between rounded-[20px] border border-[#EAEAEA] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-colors hover:border-[#D4D4D8]"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#8E8E93] uppercase">
              <Headphones className="h-3.5 w-3.5" />
              Now Building
            </span>

            {/* 3-Bar Animated Equalizer Waveform */}
            <div className="flex h-4 items-end gap-1" aria-hidden="true">
              {[0, 1, 2].map((bar) => (
                <motion.span
                  key={bar}
                  animate={{ height: ['35%', '100%', '45%'] }}
                  transition={{
                    duration: 0.9 + bar * 0.2,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: bar * 0.15,
                  }}
                  className="w-1 rounded-full bg-[#111111]"
                />
              ))}
            </div>
          </div>

          <div className="mt-5">
            <div className="font-heading text-base font-semibold tracking-tight text-[#111111]">
              Minimalist Design Systems
            </div>
            <p className="mt-1 font-mono-tech text-[11px] text-[#666666]">
              Playing: Nujabes — Feather
            </p>
          </div>
        </motion.div>

        {/* 3. Morphing Copy-Email Card */}
        <motion.button
          type="button"
          onClick={handleCopy}
          initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true, amount: 0.15 }}
          whileTap={{ scale: 0.975 }}
          transition={{ ...SPRING, delay: 0.12 }}
          className="flex flex-col justify-between rounded-[20px] border border-[#EAEAEA] bg-white p-5 text-left shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-colors hover:border-[#D4D4D8]"
        >
          <div className="flex w-full items-center justify-between">
            <span className="font-mono-tech text-[11px] text-[#8E8E93] uppercase">
              Direct Contact
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F4F4F5] text-[#111111]">
              {copied ? <Check className="h-3.5 w-3.5 text-[#10B981]" /> : <Copy className="h-3.5 w-3.5" />}
            </span>
          </div>

          <div className="mt-5 w-full">
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.div
                  key="copied"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="font-heading text-base font-semibold text-[#10B981]"
                >
                  Copied to clipboard ✓
                </motion.div>
              ) : (
                <motion.div
                  key="copy"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                  className="font-heading text-base font-semibold text-[#111111]"
                >
                  Copy Email
                </motion.div>
              )}
            </AnimatePresence>
            <p className="mt-1 truncate font-mono-tech text-[11px] text-[#666666]">{EMAIL}</p>
          </div>
        </motion.button>
      </div>
    </section>
  );
}
