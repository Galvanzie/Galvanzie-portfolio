import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Thumbnail Design',
    desc: 'Scroll-stopping YouTube thumbnails engineered around retention psychology, composition, and brand consistency.',
    includes: [
      '2–3 concept directions per video',
      'Face cut-outs & background compositing',
      'Custom typography treatment',
      'A/B variants for testing',
      'Unlimited revisions',
    ],
  },
  {
    id: '02',
    title: 'Logo & Brand Identity',
    desc: 'Distinctive marks built inside a full system — from favicon to billboard. Includes strategy, exploration, and rollout.',
    includes: [
      'Brand strategy & positioning',
      'Primary + secondary marks',
      'Color, type & motion guidelines',
      'Business collateral',
      'Full brand book (PDF)',
    ],
  },
  {
    id: '03',
    title: 'Visual System & Channel Kit',
    desc: 'A cohesive visual universe for creators — banners, end-screens, podcast covers, merch, and motion templates.',
    includes: [
      'Channel banner + avatar',
      'Podcast & shorts covers',
      'End-screen & overlay templates',
      'Merch design (2 pieces)',
      'Reusable Figma system',
    ],
  },
];

const Services = () => {
  const [open, setOpen] = useState<string | null>('01');

  return (
    <section id="services" className="relative py-32 px-6 lg:px-10 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 lg:sticky lg:top-32 self-start">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-mono-alt uppercase tracking-[0.25em] text-purple-400">
                / 04 — Services
              </span>
            </div>
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.95] mb-8">
              What I <br />
              <span className="italic font-light">build with you.</span>
            </h2>

          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-white/10">
              {services.map((s, i) => {
                const isOpen = open === s.id;
                return (
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="border-b border-white/10"
                  >
                    <button
                      onClick={() => setOpen(isOpen ? null : s.id)}
                      className="w-full py-8 flex items-center justify-between text-left group"
                    >
                      <div className="flex items-baseline gap-6">
                        <span className="font-mono-alt text-sm text-purple-400">{s.id}</span>
                        <div>
                          <h3 className="font-display font-bold text-3xl md:text-4xl tracking-tight group-hover:text-purple-400 transition-colors">
                            {s.title}
                          </h3>
                        </div>
                      </div>
                      <span className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center shrink-0">
                        {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                      </span>
                    </button>
                    <motion.div
                      initial={false}
                      animate={{
                        height: isOpen ? 'auto' : 0,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 pl-14 grid md:grid-cols-2 gap-8">
                        <p className="text-white/70 leading-relaxed">{s.desc}</p>
                        <ul className="space-y-2">
                          {s.includes.map((it) => (
                            <li key={it} className="flex items-start gap-3 text-sm text-white/60">
                              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0" />
                              {it}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
