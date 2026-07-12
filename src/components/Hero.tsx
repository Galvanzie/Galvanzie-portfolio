import { motion } from 'framer-motion';
import { ArrowUpRight, Play } from 'lucide-react';
import Logo from './Logo';

const Hero = () => {
  return (
    <section
      id="top"
      className="relative min-h-screen pt-32 pb-16 overflow-hidden flex flex-col justify-between"
    >
      {/* Ambient background gradients */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] rounded-full bg-purple-600/20 blur-[140px] animate-float-slow" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-violet-900/30 blur-[160px]" />
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="max-w-[1400px] mx-auto w-full px-6 lg:px-10 grid lg:grid-cols-12 gap-10 items-center flex-1">
        {/* Left: Text */}
        <div className="lg:col-span-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[11px] font-mono-alt uppercase tracking-[0.25em] text-white/50">
              Available for Q2 2026 — 2 slots left
            </span>
          </motion.div>

          <h1 className="font-display font-bold text-[13vw] lg:text-[10rem] leading-[0.85] tracking-[-0.04em]">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            >
              THUMBNAILS
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.65, 0, 0.35, 1] }}
              className="flex items-center gap-4 lg:gap-8"
            >
              <span className="text-stroke">THAT</span>
              <span className="inline-flex items-center justify-center w-[0.9em] h-[0.9em] rounded-full bg-purple-500 overflow-hidden">
                <Logo />
              </span>
              <span>CLICK.</span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.65, 0, 0.35, 1] }}
            >
              LOGOS <span className="text-stroke">THAT LAST.</span>
            </motion.div>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-12 grid md:grid-cols-2 gap-10 items-end"
          >
            <p className="text-white/60 text-lg leading-relaxed max-w-md">
              I'm <span className="text-white font-semibold">Galvanzie</span> — a visual designer
              helping creators and founders craft scroll-stopping thumbnails and
              identity systems that command attention.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="group inline-flex items-center gap-3 px-7 py-4 bg-white text-black rounded-full font-semibold text-sm"
              >
                View selected work
                <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                  <ArrowUpRight size={14} />
                </span>
              </a>
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-7 py-4 border border-white/15 rounded-full font-semibold text-sm hover:bg-white/5"
              >
                <Play size={14} className="fill-current" />
                Book a call
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right: Meta card */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="lg:col-span-4 hidden lg:flex flex-col gap-6"
        >
          <div className="border border-white/10 rounded-2xl p-6 bg-white/[0.02] backdrop-blur-sm">
            <div className="flex items-center justify-between mb-6">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-mono-alt">
                / Impact
              </span>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40 font-mono-alt">
                2020 — 26
              </span>
            </div>
            <div className="space-y-5">
              <div>
                <div className="font-display text-5xl font-bold">2.4B+</div>
                <div className="text-xs text-white/50 mt-1">Views generated across client videos</div>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="font-display text-5xl font-bold">180<span className="text-purple-500">+</span></div>
                <div className="text-xs text-white/50 mt-1">Brands & creators worldwide</div>
              </div>
              <div className="h-px bg-white/10" />
              <div>
                <div className="font-display text-5xl font-bold">14%</div>
                <div className="text-xs text-white/50 mt-1">Avg. CTR uplift on redesigned thumbnails</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative mt-16 border-y border-white/10 py-6 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, k) => (
            <div key={k} className="flex items-center shrink-0">
              {[
                'YouTube Thumbnails',
                'Brand Identity',
                'Logo Design',
                'Channel Art',
                'Visual Systems',
                'Motion Graphics',
                'Podcast Branding',
                'Merch Design',
              ].map((s) => (
                <span key={s} className="flex items-center px-8">
                  <span className="font-display font-bold text-3xl md:text-5xl tracking-tighter">
                    {s}
                  </span>
                  <span className="mx-8 w-2 h-2 rounded-full bg-purple-500" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
