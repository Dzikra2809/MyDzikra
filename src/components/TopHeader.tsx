import { motion } from 'framer-motion';

export function TopHeader() {
  return (
    <header className="fixed top-0 right-0 left-0 z-40 px-4 py-4 sm:px-8 sm:py-5 pointer-events-none">
      <div className="mx-auto flex max-w-6xl items-center justify-between">
        {/* Clean DSR Logo */}
        <motion.a
          href="#home"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="pointer-events-auto flex items-center gap-2.5 rounded-full border border-[#EAEAEA] bg-white/90 px-3.5 py-1.5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] backdrop-blur-md transition-colors hover:border-[#D4D4D8]"
        >
          <img
            src="assets/dsr-logo.png"
            alt="DSR Logo"
            className="h-5 w-auto object-contain"
          />
          <span className="font-heading text-xs font-semibold tracking-tight text-[#111111]">
            dzikra.
          </span>
        </motion.a>
      </div>
    </header>
  );
}
