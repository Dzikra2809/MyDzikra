import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Globe, Hand, RotateCw } from 'lucide-react';
import { MOODS } from '../lib/themes';
import { Lanyard3D } from './Lanyard3D';

interface HeroProps {
  started: boolean;
}

const SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 280,
  damping: 28,
  mass: 0.9,
};

export function Hero({ started }: HeroProps) {
  const heroRef = useRef<HTMLElement | null>(null);
  const [hasGrabbed, setHasGrabbed] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [isMobileLayout, setIsMobileLayout] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 1024 : false
  );

  // Use the calm Sage/Terracotta lanyard palette which pops cleanly on #FAFAFA
  const lanyardMood = MOODS.sage;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobileLayout(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  /* ======================================================================== */
  /* MOBILE & TABLET HERO (< 1024px): Clean White Stage + Masked Typography   */
  /* ======================================================================== */
  if (isMobileLayout) {
    return (
      <section
        id="home"
        className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#FAFAFA] px-4 pt-20 pb-8 select-none sm:px-8"
      >
        <div aria-hidden="true" className="light-grid-bg pointer-events-none absolute inset-0 opacity-60" />

        {/* Dedicated 3D Hanging Lanyard Stage Card */}
        <motion.div
          initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
          animate={
            started
              ? { opacity: 1, y: 0, filter: 'blur(0px)' }
              : { opacity: 0, y: 18, filter: 'blur(6px)' }
          }
          transition={{ ...SPRING_TRANSITION, delay: 0.08 }}
          className="relative z-10 mx-auto w-full max-w-md overflow-hidden rounded-[20px] border border-[#EAEAEA] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]"
        >
          {/* 3D Canvas Stage */}
          <div className="relative h-[340px] w-full bg-gradient-to-b from-[#F4F4F5]/60 to-white sm:h-[380px]">
            {/* Bold Background Portrait inside Mobile Stage */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-end justify-center overflow-hidden opacity-65"
            >
              <img
                src="assets/dzikra-hero-bg.png"
                alt=""
                className="h-[108%] w-auto max-w-none object-contain object-bottom contrast-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(to top, #FFFFFF 0%, transparent 24%)',
                }}
              />
            </div>

            {started && (
              <Lanyard3D
                mood={lanyardMood}
                isMobile={true}
                onFirstGrab={() => setHasGrabbed(true)}
                flipped={flipped}
                onToggleFlip={() => setFlipped((f) => !f)}
              />
            )}
          </div>

          {/* Stage Bottom Controls */}
          <div className="relative z-30 flex items-center justify-between gap-2 border-t border-[#EAEAEA] bg-[#FAFAFA] px-3.5 py-2.5">
            <div className="flex items-center gap-1.5 font-mono-tech text-[10px] text-[#666666]">
              <Hand className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
              <span>{hasGrabbed ? 'Drag to swing!' : 'Drag 3D card above'}</span>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-3 py-1 font-mono-tech text-[10px] font-medium text-[#111111] transition-colors hover:border-[#D4D4D8]"
            >
              <RotateCw className="h-3 w-3" />
              <span>{flipped ? 'Front' : 'Flip 3D'}</span>
            </motion.button>
          </div>
        </motion.div>

        {/* Masked Kinetic Hero Typography */}
        <div className="relative z-10 mx-auto mt-5 w-full max-w-md">
          <div className="mb-2 overflow-hidden">
            <motion.div
              initial={{ y: '100%' }}
              animate={started ? { y: '0%' } : { y: '100%' }}
              transition={{ ...SPRING_TRANSITION, delay: 0.1 }}
              className="font-condensed flex flex-wrap items-baseline gap-x-2 text-[11vw] leading-[0.9] tracking-[-0.02em] uppercase sm:text-5xl"
            >
              <span className="text-[#111111]">DZIKRA</span>
              <span className="text-[#111111]/25">SEPTA</span>
              <span className="text-[#D4D4D8]">RAMADHAN</span>
            </motion.div>
          </div>

          <h1 className="font-heading text-2xl font-bold leading-[1.2] tracking-tight text-[#111111] sm:text-3xl">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '100%' }}
                animate={started ? { y: '0%' } : { y: '100%' }}
                transition={{ ...SPRING_TRANSITION, delay: 0.14 }}
              >
                Designing clean digital
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block text-[#666666]"
                initial={{ y: '100%' }}
                animate={started ? { y: '0%' } : { y: '100%' }}
                transition={{ ...SPRING_TRANSITION, delay: 0.22 }}
              >
                products &amp; web experiences.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ ...SPRING_TRANSITION, delay: 0.3 }}
            className="mt-3 text-sm leading-relaxed text-[#666666]"
          >
            Dzikra Septa Ramadhan — Product Designer &amp; Creative Developer crafting calm,
            functional interfaces from concept to production.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ ...SPRING_TRANSITION, delay: 0.36 }}
            className="mt-5 flex items-center gap-3"
          >
            <motion.a
              href="#work"
              whileTap={{ scale: 0.975 }}
              className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#27272A]"
            >
              <span>Selected Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.a>
            <motion.a
              href="#contact"
              whileTap={{ scale: 0.975 }}
              className="inline-flex items-center rounded-full border border-[#EAEAEA] bg-white px-5 py-2.5 text-xs font-medium text-[#111111] transition-colors hover:border-[#D4D4D8]"
            >
              Get in touch
            </motion.a>
          </motion.div>
        </div>
      </section>
    );
  }

  /* ======================================================================== */
  /* DESKTOP HERO (>= 1024px): Signature 3D Lanyard + Clean Light Editorial   */
  /* ======================================================================== */
  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#FAFAFA] pt-24 pb-6 select-none"
    >
      {/* Subtle Architectural Grid */}
      <div
        aria-hidden="true"
        className="light-grid-bg pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black,transparent)]"
      />

      {/* Large Atmospheric Background Portrait of Dzikra (Matches Reference Scale & Presence) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 z-[5] flex items-end justify-center overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={started ? { opacity: 0.82, scale: 1 } : { opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.0, ease: 'easeOut' }}
          className="relative h-[106vh] max-h-[1080px] w-auto"
        >
          <img
            src="assets/dzikra-hero-bg.png"
            alt=""
            className="h-full w-auto max-w-none object-contain object-bottom contrast-105"
          />
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(to top, #FAFAFA 0%, transparent 20%)',
            }}
          />
        </motion.div>
      </div>

      {/* Middle Row: Left Location Badge + Center 3D Space + Right Editorial Statement */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-12 items-center gap-8 px-8 pt-6">
        {/* Left Location Pill */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={started ? { opacity: 1, x: 0 } : { opacity: 0, x: -24 }}
          transition={{ ...SPRING_TRANSITION, delay: 0.15 }}
          className="col-span-4 flex justify-start"
        >
          <div className="inline-flex items-stretch overflow-hidden rounded-[16px] border border-[#EAEAEA] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
            <div className="flex w-12 items-center justify-center bg-[#111111] text-white">
              <Globe className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <div className="flex flex-col justify-center px-4 py-2.5">
              <span className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] text-[#111111] uppercase">
                BASED IN JAKARTA,
              </span>
              <span className="font-mono-tech mt-0.5 text-[10px] tracking-[0.14em] text-[#8E8E93] uppercase">
                WORKING GLOBALLY
              </span>
            </div>
          </div>
        </motion.div>

        {/* Center Spacer for Hanging 3D Lanyard */}
        <div className="col-span-4 h-[340px]" />

        {/* Right Editorial Bio + Magnetic CTA */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={started ? { opacity: 1, x: 0 } : { opacity: 0, x: 24 }}
          transition={{ ...SPRING_TRANSITION, delay: 0.22 }}
          className="col-span-4 text-right"
        >
          <p className="ml-auto max-w-sm text-base leading-relaxed font-normal tracking-tight text-[#666666] xl:text-lg">
            Designing clean digital products &amp; functional web experiences. Crafting interfaces
            that feel{' '}
            <span className="font-medium text-[#111111]">calm, sharp, and effortless</span>.
          </p>

          <div className="mt-5 flex items-center justify-end gap-2.5">
            <motion.a
              href="#work"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.975 }}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-xs font-medium text-white shadow-[0_2px_10px_rgba(0,0,0,0.04)] transition-colors hover:bg-[#27272A]"
            >
              <span>Selected Work</span>
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Giant Masked Kinetic Typography ("DZIKRA" + watermark "SEPTA" + "RAMADHAN") */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-6xl px-8 pt-10">
        <div className="relative flex items-end justify-between leading-[0.84]">
          {/* Watermark "SEPTA" raised half-height centered in the gap between DZIKRA and RAMADHAN */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 20 }}
            animate={started ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ ...SPRING_TRANSITION, delay: 0.16 }}
            className="font-condensed pointer-events-none absolute bottom-[48%] left-[43%] -z-10 -translate-x-1/2 text-[11.5vw] tracking-[-0.02em] text-[#111111]/20 uppercase select-none xl:text-[165px]"
          >
            SEPTA
          </motion.span>

          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: '100%' }}
              animate={started ? { y: '0%' } : { y: '100%' }}
              transition={{ ...SPRING_TRANSITION, delay: 0.12 }}
              className="font-condensed text-[11.5vw] tracking-[-0.02em] text-[#111111] uppercase xl:text-[165px]"
            >
              DZIKRA
            </motion.h1>
          </div>

          <div className="overflow-hidden">
            <motion.span
              aria-hidden="true"
              initial={{ y: '100%' }}
              animate={started ? { y: '0%' } : { y: '100%' }}
              transition={{ ...SPRING_TRANSITION, delay: 0.2 }}
              className="font-condensed block text-[11.5vw] tracking-[-0.02em] text-[#D4D4D8] uppercase xl:text-[165px]"
            >
              RAMADHAN
            </motion.span>
          </div>
        </div>

        {/* Bottom Lanyard Helper Bar */}
        <div className="relative z-30 mt-3 flex items-center justify-end gap-3 border-t border-[#EAEAEA] pt-3 font-mono-tech text-[11px] text-[#8E8E93]">
          <div className="flex items-center gap-2.5">
            {!hasGrabbed && (
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-1 text-[11px] text-[#666666]"
              >
                <Hand className="h-3.5 w-3.5 text-[#111111]" />
                <span>Drag &amp; release the 3D card</span>
              </motion.div>
            )}

            <motion.button
              type="button"
              whileTap={{ scale: 0.975 }}
              onClick={() => setFlipped((f) => !f)}
              className="pointer-events-auto flex items-center gap-1.5 rounded-full border border-[#EAEAEA] bg-white px-3.5 py-1 text-[11px] font-medium text-[#111111] transition-colors hover:border-[#D4D4D8]"
            >
              <RotateCw className="h-3 w-3" />
              <span>{flipped ? 'Front View' : 'Flip Card (3D)'}</span>
            </motion.button>
          </div>
        </div>
      </div>

      {/* Centerpiece Interactive 3D Hanging Lanyard Card Layer */}
      {started && (
        <Lanyard3D
          mood={lanyardMood}
          eventSourceRef={heroRef}
          isMobile={false}
          onFirstGrab={() => setHasGrabbed(true)}
          flipped={flipped}
          onToggleFlip={() => setFlipped((f) => !f)}
        />
      )}
    </section>
  );
}
