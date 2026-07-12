import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import Logo from './Logo';

const About = () => {
  return (
    <section id="about" className="relative py-32 px-6 lg:px-10 border-t border-white/5">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="aspect-[4/5] rounded-3xl bg-gradient-to-br from-purple-900 via-zinc-900 to-black overflow-hidden relative">
                <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-gradient-to-br from-purple-600 to-violet-900" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-56 h-56 bg-[#060606] rounded-full flex items-center justify-center shadow-2xl shadow-purple-500/20 border border-white/10">
                    <Logo />
                  </div>
                </div>
                <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
                  <div>
                    <div className="text-[10px] uppercase tracking-widest text-white/60 mb-1 font-mono-alt">
                      Est. 2020
                    </div>
                    <div className="font-display font-bold text-2xl">Galvanzie Studio</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[10px] uppercase tracking-widest text-white/60 mb-1 font-mono-alt">
                      Based
                    </div>
                    <div className="font-display font-bold text-xl">Remote</div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -left-6 rounded-2xl bg-white text-black px-5 py-4 shadow-xl"
              >
                <div className="text-[10px] uppercase tracking-widest text-black/50 font-mono-alt">Rating</div>
                <div className="font-display font-bold text-xl">5.0 ★ / 180+ reviews</div>
              </motion.div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-mono-alt uppercase tracking-[0.25em] text-purple-400">
                / 03 — About
              </span>
            </div>
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.95] mb-10">
              Design with <br />
              <span className="italic font-light">intent, not decoration.</span>
            </h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed max-w-2xl">
              <p>
                I'm <span className="text-white font-semibold">Galvanzie</span> — a visual
                designer obsessed with the intersection of attention and craft.
                For six years I've built brand systems and thumbnails for
                creators, agencies, and venture-backed founders.
              </p>
              <p>
                My work sits somewhere between an editorial art director and a
                growth marketer. Every pixel earns its place — and every mark I
                ship is engineered to survive contact with the algorithm and time.
              </p>
            </div>

            {/* Client / capability strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14 pt-10 border-t border-white/10">
              {[
                { k: '6+', v: 'Years designing' },
                { k: '180+', v: 'Brands shipped' },
                { k: '2.4B', v: 'Views influenced' },
                { k: '14', v: 'Countries served' },
              ].map((s) => (
                <div key={s.v}>
                  <div className="font-display font-bold text-4xl">{s.k}</div>
                  <div className="text-xs text-white/50 mt-1 uppercase tracking-widest">{s.v}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

const socials = [
  { name: 'Twitter / X', handle: '@WRaith560274782', href: 'https://x.com/WRaith560274782', icon: <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
  { name: 'Telegram', handle: '@Galvanzie', href: 'https://t.me/Galvanzie', icon: <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg> },
];

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const email = 'wraith0775@gmail.com';

  const copy = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative pt-32 pb-10 px-6 lg:px-10 border-t border-white/5 overflow-hidden">
      {/* Ambient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[900px] rounded-full bg-purple-600/20 blur-[180px]" />
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-mono-alt uppercase tracking-[0.25em] text-purple-400">
            / 05 — Contact
          </span>
        </div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-[16vw] lg:text-[13rem] leading-[0.85] tracking-[-0.04em]"
        >
          Let's build <br />
          <span className="italic font-light">something bold.</span>
        </motion.h2>

        <a
          href="#socials"
          className="inline-block mt-12 font-display font-bold text-3xl md:text-5xl tracking-tight text-white/80 hover:text-purple-400 transition-colors"
        >
          Contact US ↓
        </a>

        <div id="socials" className="mt-20 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center">
                <Mail size={20} />
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono-alt">Direct email</div>
                <button
                  onClick={copy}
                  className="group inline-flex items-center gap-3 font-display text-2xl md:text-3xl font-semibold hover:text-purple-400 transition-colors"
                >
                  {email}
                  <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-white/60 group-hover:text-white">
                    {copied ? <Check size={14} /> : <Copy size={14} />}
                  </span>
                </button>
              </div>
            </div>

            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${email}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-4 mt-4 px-8 py-6 rounded-full bg-white text-black font-semibold text-lg"
            >
              Start the conversation
              <span className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:rotate-45 transition-transform">
                <ArrowUpRight size={18} />
              </span>
            </a>

            <div className="mt-10 flex items-center gap-4 text-sm text-white/50">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Currently accepting projects for Q2 2026 — typical reply within 12h.
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="text-[10px] uppercase tracking-widest text-white/40 font-mono-alt mb-4">
              / Elsewhere
            </div>
            <div className="border-t border-white/10">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-5 border-b border-white/10 hover:pl-4 transition-all"
                >
                  <span className="flex items-center gap-3 font-display font-semibold text-2xl">
                    <span className="text-white/50 group-hover:text-white transition-colors">{s.icon}</span>
                    {s.name}
                  </span>
                  <span className="flex items-center gap-3 text-white/50 group-hover:text-white transition-colors">
                    <span className="text-sm">{s.handle}</span>
                    <ArrowUpRight size={16} className="group-hover:rotate-45 transition-transform" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-xs text-white/40">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-[#060606] rounded-full flex items-center justify-center border border-white/10">
              <Logo />
            </div>
            <span className="font-mono-alt uppercase tracking-widest">
              © 2026 Galvanzie Studio — All rights reserved
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono-alt uppercase tracking-widest">
            <span>Site by Galvanzie</span>
            <span>·</span>
            <span>v3.0</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export { About, Contact };
