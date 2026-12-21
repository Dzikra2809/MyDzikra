import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Download } from 'lucide-react';
import { Preloader } from './components/Preloader';
import { TopHeader } from './components/TopHeader';
import { Hero } from './components/Hero';
import { ProjectBento, ProjectItem } from './components/ProjectBento';
import { CaseStudyModal } from './components/CaseStudyModal';
import { LivingWidgets } from './components/LivingWidgets';
import { FloatingDock } from './components/FloatingDock';

const STACK_LIST = [
  'React',
  'TypeScript',
  'Next.js',
  'Tailwind CSS',
  'Framer Motion',
  'Three.js / WebGL',
  'Figma',
  'Framer',
  'Node.js',
  'PostgreSQL',
  'Vite',
];

const SPRING = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export function App() {
  const [started, setStarted] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#111111]">
      {/* Simple Shimmer Curtain Preloader */}
      <Preloader onComplete={() => setStarted(true)} />

      {/* Minimal Top Status Header */}
      <TopHeader />

      {/* Main Content */}
      <main className="pb-24">
        {/* Preserved 3D Hanging Lanyard Hero adapted to Light Editorial Aesthetic */}
        <Hero started={started} />

        {/* Selected Work (Asymmetric Bento Grid with Scroll-Linked Parallax) */}
        <ProjectBento onSelectProject={setSelectedProject} />

        {/* Interactive "Living" Bento Row (Time, Now Building, Morphing Copy-Email) */}
        <LivingWidgets />

        {/* Minimalist Stack & Capabilities Section */}
        <section id="stack" className="mx-auto max-w-6xl px-4 py-12 sm:px-8 sm:py-16">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={SPRING}
            className="rounded-[20px] border border-[#EAEAEA] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8E8E93] uppercase">
                  Core Toolkit
                </span>
                <h2 className="font-heading mt-1.5 text-xl font-bold tracking-tight text-[#111111] sm:text-2xl">
                  Technologies &amp; craft
                </h2>
              </div>
              <p className="text-xs text-[#666666]">
                Chosen for speed, clarity, and tactile motion.
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {STACK_LIST.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-[#EAEAEA] bg-[#F4F4F5] px-4 py-1.5 font-mono-tech text-xs font-medium text-[#111111]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Minimalist Contact Footer */}
        <footer id="contact" className="mx-auto max-w-6xl px-4 pt-8 pb-12 sm:px-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 24, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true, amount: 0.15 }}
            transition={SPRING}
            className="flex flex-col justify-between gap-6 rounded-[20px] border border-[#EAEAEA] bg-white p-6 shadow-[0_2px_10px_rgba(0,0,0,0.02)] sm:flex-row sm:items-center sm:p-8"
          >
            <div>
              <span className="font-mono-tech text-[11px] tracking-[0.18em] text-[#8E8E93] uppercase">
                Let&apos;s Collaborate
              </span>
              <h2 className="font-heading mt-1.5 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                Have a project in mind?
              </h2>
              <p className="mt-1 text-sm text-[#666666]">
                Open for UI/UX design, web development, and creative collaborations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <motion.a
                href="mailto:dzikrahrhamadhan28@gmail.com"
                whileTap={{ scale: 0.975 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
              >
                <span>Send Email</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
              <motion.a
                href="/cv-dzikra-septa-ramadhan.pdf"
                download
                whileTap={{ scale: 0.975 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#D4D4D8]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Download CV</span>
              </motion.a>
              <motion.a
                href="https://github.com/Dzikra2809"
                target="_blank"
                rel="noreferrer"
                whileTap={{ scale: 0.975 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#D4D4D8]"
              >
                <span>GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
              <motion.a
                href="https://vercel.com/dzikrahrhamadhan28-4748s-projects"
                target="_blank"
                rel="noreferrer"
                whileTap={{ scale: 0.975 }}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-[#FAFAFA] px-4 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#D4D4D8]"
              >
                <span>Vercel</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </motion.a>
            </div>
          </motion.div>

          <div className="mt-8 flex flex-col items-center justify-between gap-2 font-mono-tech text-[11px] text-[#8E8E93] sm:flex-row">
            <span>© 2026 Dzikra Septa Ramadhan</span>
            <span>Jakarta, Indonesia</span>
          </div>
        </footer>
      </main>

      {/* Shared-Element Case Study Modal */}
      <CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      {/* Floating Bottom Pill Dock */}
      <FloatingDock />
    </div>
  );
}

export default App;
