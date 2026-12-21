import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { ProjectItem, ProjectWireframe } from './ProjectBento';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#111111]/30 p-3 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            layoutId={`project-card-${project.id}`}
            onClick={(e) => e.stopPropagation()}
            transition={{ type: 'spring', stiffness: 280, damping: 28, mass: 0.9 }}
            className="relative max-h-[88svh] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-[#EAEAEA] bg-white p-5 shadow-xl sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#F4F4F5] px-3 py-1 font-mono-tech text-[11px] font-medium text-[#666666]">
                    {project.category}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[#8E8E93]">{project.year}</span>
                </div>
                <h3 className="font-heading mt-3 text-2xl font-bold tracking-tight text-[#111111] sm:text-3xl">
                  {project.title}
                </h3>
                <p className="mt-1 text-sm text-[#666666]">{project.subtitle}</p>
              </div>

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={onClose}
                aria-label="Close case study"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#EAEAEA] bg-[#FAFAFA] text-[#111111] transition-colors hover:border-[#D4D4D8]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            </div>

            {/* Visual Preview */}
            <div className="mt-6">
              <ProjectWireframe id={project.id} />
            </div>

            {/* Metrics Row */}
            <div className="mt-5 grid grid-cols-2 gap-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-[#EAEAEA] bg-[#FAFAFA] p-3.5"
                >
                  <div className="font-mono-tech text-[10px] text-[#8E8E93] uppercase">
                    {m.label}
                  </div>
                  <div className="font-heading mt-1 text-lg font-bold text-[#111111]">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>

            {/* Problem & UI/UX Process */}
            <div className="mt-6 space-y-5">
              <div>
                <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.15em] text-[#8E8E93] uppercase">
                  The Problem
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">{project.problem}</p>
              </div>

              <div>
                <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.15em] text-[#8E8E93] uppercase">
                  UI/UX Process &amp; Execution
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">{project.process}</p>
              </div>
            </div>

            {/* Tech Stack & Live Link */}
            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-[#EAEAEA] pt-5 sm:flex-row sm:items-end">
              <div>
                <h4 className="font-mono-tech text-[11px] font-semibold tracking-[0.15em] text-[#8E8E93] uppercase">
                  Tech Stack
                </h4>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[#EAEAEA] bg-[#F4F4F5] px-3 py-1 font-mono-tech text-xs text-[#111111]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={{ scale: 0.975 }}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#111111] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
                >
                  <span>{project.liveLabel ?? 'Open Project'}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </motion.a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
