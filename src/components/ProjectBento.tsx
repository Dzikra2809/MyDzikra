import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  span: string;
  problem: string;
  process: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  liveUrl?: string;
  liveLabel?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 'simpati-redesign',
    title: 'Telkomsel simPATI Web Dashboard',
    subtitle: 'Telecom Self-Service & Quota Management Redesign',
    category: 'UI/UX Design',
    year: '2026',
    span: 'md:col-span-7',
    problem:
      'Legacy telecom dashboards often overwhelm users with cluttered promo banners, making simple tasks like checking remaining data quota or renewing packages feel slow.',
    process:
      'Restructured the information hierarchy around a single-glance usage ring, modular package cards, and calm neutral surfaces with clear typographic contrast.',
    stack: ['Figma', 'Design System', 'React', 'Tailwind CSS'],
    metrics: [
      { label: 'Task Completion', value: '+42%' },
      { label: 'Visual Clarity', value: '98/100' },
    ],
    liveUrl: 'https://www.figma.com/design/5Tfr8n1aZnDUuKTWuW72f6/redesign-telkomsel?m=auto&t=sLpNf2SbZJlpp8uj-6',
    liveLabel: 'View Figma Design',
  },
  {
    id: 'monoflow-music',
    title: 'MONOFLOW Music Streaming',
    subtitle: 'Minimalist Audio Player & Focus Radio',
    category: 'Product & Web',
    year: '2026',
    span: 'md:col-span-5',
    problem:
      'Modern streaming apps compete for attention with social feeds and noisy recommendations, distracting listeners during deep work.',
    process:
      'Crafted a distraction-free, editorial audio interface featuring tactile playback controls, subtle waveform feedback, and keyboard-first navigation.',
    stack: ['React', 'TypeScript', 'Framer Motion', 'Web Audio'],
    metrics: [
      { label: 'Interaction', value: '60fps' },
      { label: 'Focus Mode', value: 'Zero-Ad' },
    ],
    liveUrl: 'https://project-almvq.vercel.app/',
    liveLabel: 'Open Live App',
  },
  {
    id: 'pengeluaran-ghoib',
    title: 'PengeluaranGhoib Tracker',
    subtitle: 'Invisible Expense & Micro-Spending Tracker',
    category: 'Mobile & Web App',
    year: '2025',
    span: 'md:col-span-5',
    problem:
      'Small daily impulse purchases ("pengeluaran ghoib") quietly drain monthly budgets because logging them in traditional finance apps takes too many taps.',
    process:
      'Designed a 2-tap quick-entry flow with instant category pills, clean weekly burn-rate charts, and calm visual summaries.',
    stack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind'],
    metrics: [
      { label: 'Log Speed', value: '< 3 sec' },
      { label: 'Retention', value: '4.9★' },
    ],
    liveUrl: 'https://dzikra2809.github.io/PengeluaranGhoib/',
    liveLabel: 'Open Live App',
  },
  {
    id: 'chordcraft-studio',
    title: 'Chordcraft Harmonic Studio',
    subtitle: 'Interactive Web-Based Chord Progression Tool',
    category: 'Creative Dev',
    year: '2026',
    span: 'md:col-span-7',
    problem:
      'Songwriters and learners need an immediate, zero-setup way to audition harmonic progressions without booting heavy desktop DAWs.',
    process:
      'Built a browser-native synth engine paired with clean tactile chord pads, real-time voicings, and responsive layout across desktop and mobile.',
    stack: ['React', 'Vite', 'Web Audio API', 'Framer Motion'],
    metrics: [
      { label: 'Audio Latency', value: '< 12ms' },
      { label: 'Bundle Size', value: 'Lightweight' },
    ],
    liveUrl: 'https://github.com/Dzikra2809',
    liveLabel: 'View on GitHub',
  },
];

/* Minimalist CSS-crafted Device/Browser UI Wireframe Previews */
export function ProjectWireframe({ id }: { id: string }) {
  if (id === 'simpati-redesign') {
    return (
      <div className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#D4D4D8]" />
            <span className="h-2 w-2 rounded-full bg-[#D4D4D8]" />
            <span className="h-2 w-2 rounded-full bg-[#D4D4D8]" />
          </div>
          <span className="font-mono-tech text-[10px] text-[#8E8E93]">simpati.telkomsel.id</span>
        </div>
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          <div className="col-span-2 rounded-lg border border-[#EAEAEA] bg-white p-3">
            <div className="font-mono-tech text-[9px] text-[#8E8E93] uppercase">Active Quota</div>
            <div className="mt-1 font-heading text-lg font-bold text-[#111111]">42.8 GB</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F4F4F5]">
              <div className="h-full w-[68%] rounded-full bg-[#111111]" />
            </div>
          </div>
          <div className="rounded-lg border border-[#EAEAEA] bg-white p-3">
            <div className="font-mono-tech text-[9px] text-[#8E8E93] uppercase">Valid</div>
            <div className="mt-1 font-heading text-lg font-bold text-[#111111]">18d</div>
            <div className="mt-2 inline-block rounded-full bg-[#F4F4F5] px-2 py-0.5 font-mono-tech text-[9px] text-[#111111]">
              Auto-Renew
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'monoflow-music') {
    return (
      <div className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#111111] font-mono-tech text-[10px] font-semibold text-white">
              MF
            </div>
            <div>
              <div className="font-heading text-xs font-semibold text-[#111111]">
                Midnight Study Lo-Fi
              </div>
              <div className="font-mono-tech text-[10px] text-[#8E8E93]">MONOFLOW Radio</div>
            </div>
          </div>
          <div className="flex h-6 items-end gap-1">
            {[45, 90, 60, 80].map((h, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-[#111111]"
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <span className="font-mono-tech text-[9px] text-[#8E8E93]">01:42</span>
          <div className="h-1 flex-1 rounded-full bg-[#EAEAEA]">
            <div className="h-full w-[45%] rounded-full bg-[#111111]" />
          </div>
          <span className="font-mono-tech text-[9px] text-[#8E8E93]">03:50</span>
        </div>
      </div>
    );
  }

  if (id === 'pengeluaran-ghoib') {
    return (
      <div className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
        <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-2">
          <span className="font-mono-tech text-[10px] text-[#8E8E93]">THIS WEEK</span>
          <span className="font-heading text-xs font-bold text-[#111111]">Rp 284.000</span>
        </div>
        <div className="mt-3 space-y-1.5">
          {[
            { name: 'Iced Matcha Latte', cost: '-Rp 38.000' },
            { name: 'Gojek Ride', cost: '-Rp 22.000' },
          ].map((row) => (
            <div
              key={row.name}
              className="flex items-center justify-between rounded-lg border border-[#EAEAEA] bg-white px-2.5 py-1.5 text-[11px]"
            >
              <span className="text-[#111111]">{row.name}</span>
              <span className="font-mono-tech text-[#666666]">{row.cost}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-4">
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[10px] text-[#8E8E93]">PROGRESSION · 118 BPM</span>
        <span className="rounded-full bg-[#F4F4F5] px-2 py-0.5 font-mono-tech text-[9px] text-[#111111]">
          Web Audio
        </span>
      </div>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {['Cmaj9', 'Am11', 'Fmaj7', 'G13'].map((chord, idx) => (
          <div
            key={chord}
            className={`rounded-lg border py-2.5 text-center font-mono-tech text-[11px] font-medium ${
              idx === 0
                ? 'border-[#111111] bg-[#111111] text-white'
                : 'border-[#EAEAEA] bg-white text-[#111111]'
            }`}
          >
            {chord}
          </div>
        ))}
      </div>
    </div>
  );
}

function ParallaxBentoCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  onSelect: (p: ProjectItem) => void;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });
  // Subtle scroll-linked vertical parallax offset for the UI preview frame
  const previewY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  return (
    <motion.div
      ref={cardRef}
      layoutId={`project-card-${project.id}`}
      onClick={() => onSelect(project)}
      initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.15 }}
      whileTap={{ scale: 0.975 }}
      transition={{
        type: 'spring',
        stiffness: 280,
        damping: 28,
        mass: 0.9,
        delay: index * 0.06,
      }}
      className={`group cursor-pointer rounded-[20px] border border-[#EAEAEA] bg-white p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] transition-colors hover:border-[#D4D4D8] sm:p-6 ${project.span}`}
    >
      <div className="flex h-full flex-col justify-between gap-5">
        {/* Scroll-linked Parallax Device/UI Preview */}
        <div className="overflow-hidden rounded-xl">
          <motion.div style={{ y: previewY }}>
            <ProjectWireframe id={project.id} />
          </motion.div>
        </div>

        {/* Metadata & Title */}
        <div>
          <div className="flex items-center justify-between">
            <span className="rounded-full bg-[#F4F4F5] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#666666]">
              {project.category}
            </span>
            <span className="font-mono-tech text-[11px] text-[#8E8E93]">{project.year}</span>
          </div>

          <div className="mt-3.5 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-heading text-lg font-bold tracking-tight text-[#111111] sm:text-xl">
                {project.title}
              </h3>
              <p className="mt-1 text-sm text-[#666666]">{project.subtitle}</p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FAFAFA] text-[#111111] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectBento({ onSelectProject }: { onSelectProject: (p: ProjectItem) => void }) {
  return (
    <section id="work" className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ type: 'spring', stiffness: 280, damping: 28, mass: 0.9 }}
        className="mb-8 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end"
      >
        <div>
          <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8E8E93] uppercase">
            Selected Work
          </span>
          <h2 className="font-heading mt-1.5 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
            Featured projects &amp; case studies
          </h2>
        </div>
        <p className="font-mono-tech text-xs text-[#8E8E93]">
          Tap any card to read the case study
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
        {PROJECTS.map((project, idx) => (
          <ParallaxBentoCard
            key={project.id}
            project={project}
            index={idx}
            onSelect={onSelectProject}
          />
        ))}
      </div>
    </section>
  );
}
