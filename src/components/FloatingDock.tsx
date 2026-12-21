import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const DOCK_ITEMS = [
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export function FloatingDock() {
  const [active, setActive] = useState('work');
  const lockUntilRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      if (Date.now() < lockUntilRef.current) return;

      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;

      if (maxScroll > 0 && scrollTop >= maxScroll - 12) {
        setActive('contact');
        return;
      }

      const triggerY = window.innerHeight * 0.45;
      for (let i = DOCK_ITEMS.length - 1; i >= 0; i--) {
        const item = DOCK_ITEMS[i]!;
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          setActive(item.id);
          return;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      aria-label="Floating navigation dock"
      className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2"
    >
      <div className="flex items-center gap-1 rounded-full border border-[#EAEAEA] bg-white/80 p-1.5 shadow-sm backdrop-blur-xl">
        {DOCK_ITEMS.map((item) => {
          const isActive = active === item.id;
          return (
            <motion.a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => {
                lockUntilRef.current = Date.now() + 750;
                setActive(item.id);
              }}
              whileTap={{ scale: 0.96 }}
              className={`relative rounded-full px-4 py-1.5 font-heading text-xs font-medium transition-colors sm:px-5 ${
                isActive ? 'text-white' : 'text-[#666666] hover:text-[#111111]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeNav"
                  transition={{ type: 'spring', stiffness: 280, damping: 28, mass: 0.9 }}
                  className="absolute inset-0 rounded-full bg-[#111111]"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </motion.a>
          );
        })}
      </div>
    </nav>
  );
}
