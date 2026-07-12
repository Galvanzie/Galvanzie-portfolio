import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Galvanzie didn't just design thumbnails — he engineered a visual language that tripled our average view duration in 3 months.",
    name: 'Jordan Lee',
    role: 'Founder, ApexPlays',
    rating: 5,
    metric: '+22% CTR',
  },
  {
    quote: "The brand system he built is the reason sponsors take us seriously. It's cohesive, premium, and instantly recognizable.",
    name: 'Aria Chen',
    role: 'Creator, TechFolk Studio',
    rating: 5,
    metric: '+18% CTR',
  },
  {
    quote: "I've worked with a dozen designers. Galvanzie is the only one who understands that thumbnails are data, not just art.",
    name: 'Marcus Williams',
    role: 'Host, MoneyMakers',
    rating: 5,
    metric: '+31% CTR',
  },
  {
    quote: "Our rebrand brought in 40k new subscribers in the first month alone. The attention to detail is unmatched.",
    name: 'Sofia Reyes',
    role: 'CEO, MegaCreator',
    rating: 5,
    metric: '+27% CTR',
  },
];

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative py-32 px-6 lg:px-10 border-t border-white/5 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-purple-600/10 blur-[180px]" />
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-mono-alt uppercase tracking-[0.25em] text-purple-400">
                / 02 — Testimonials
              </span>
            </div>
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.95]">
              Trusted by <br />
              <span className="italic font-light">creators who ship.</span>
            </h2>
          </div>
          <p className="max-w-sm text-white/60 leading-relaxed">
            Every collaboration is a partnership. Here's what the people behind
            the channels have to say.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative rounded-3xl border border-white/10 bg-white/[0.02] p-8 md:p-10 flex flex-col justify-between hover:border-purple-500/30 transition-colors duration-500"
            >
              <div>
                <div className="flex items-center gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, s) => (
                    <Star key={s} size={14} className="fill-purple-500 text-purple-500" />
                  ))}
                </div>
                <blockquote className="font-display text-xl md:text-2xl font-semibold leading-snug tracking-tight mb-8">
                  "{t.quote}"
                </blockquote>
              </div>
              <div className="flex items-center justify-between pt-6 border-t border-white/10">
                <div>
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-white/50 mt-0.5">{t.role}</div>
                </div>
                <span className="px-3 py-1.5 rounded-full bg-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-widest">
                  {t.metric}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
