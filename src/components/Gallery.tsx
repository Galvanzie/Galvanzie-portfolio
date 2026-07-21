import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import Lightbox from './Lightbox';

const projects = [
  { id: 1, src: '/Galvanzie-portfolio/thumb-01.jpg', title: 'Thumbnail Design', span: 'md:col-span-2 md:row-span-2' },
  { id: 2, src: '/Galvanzie-portfolio/thumb-02.jpg', title: 'Brand Visual' },
  { id: 3, src: '/Galvanzie-portfolio/thumb-03.jpg', title: 'Creator Thumbnail' },
  { id: 4, src: '/Galvanzie-portfolio/thumb-04.jpg', title: 'Content Strategy' },
  { id: 5, src: '/Galvanzie-portfolio/thumb-05.jpg', title: 'Channel Identity', span: 'md:col-span-2' },
  { id: 6, src: '/Galvanzie-portfolio/thumb-06.jpg', title: 'Thumbnail Series' },
  { id: 7, src: '/Galvanzie-portfolio/thumb-07.jpg', title: 'Visual Design' },
  { id: 8, src: '/Galvanzie-portfolio/thumb-08.jpg', title: 'Brand System' },
  { id: 9, src: '/Galvanzie-portfolio/thumb-09.jpg', title: 'Before & After' },
  { id: 10, src: '/Galvanzie-portfolio/thumb-10.jpg', title: 'Motion Graphics' },
  { id: 11, src: '/Galvanzie-portfolio/thumb-11.jpg', title: 'Design Showcase' },
  { id: 12, src: '/Galvanzie-portfolio/thumb-12.jpg', title: 'Thumbnail Work', span: 'md:col-span-2' },
  { id: 13, src: '/Galvanzie-portfolio/thumb-13.jpg', title: 'KFC Brand Design' },
  { id: 14, src: '/Galvanzie-portfolio/thumb-14.jpg', title: 'Thumbnail Design' },
  { id: 15, src: '/Galvanzie-portfolio/thumb-15.jpg', title: 'Thumbnail Design' },
  { id: 16, src: '/Galvanzie-portfolio/thumb-16.jpg', title: 'Brand Visual' },
  { id: 17, src: '/Galvanzie-portfolio/thumb-17.jpg', title: 'Creator Thumbnail' },
];

const Gallery = () => {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section id="work" className="relative py-32 px-6 lg:px-10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="text-[11px] font-mono-alt uppercase tracking-[0.25em] text-purple-400">
                / 01 — Work
              </span>
            </div>
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-tighter leading-[0.95]">
              Selected <br />
              <span className="italic font-light">work.</span>
            </h2>
          </div>
          <p className="max-w-sm text-white/60 leading-relaxed">
            A curated selection of thumbnails, brand systems, and visual identities
            crafted for creators and founders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 auto-rows-[280px] gap-4">
          {projects.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: i * 0.04 }}
              onClick={() => setLightbox({ src: p.src, alt: p.title })}
              className={`group relative overflow-hidden rounded-2xl bg-zinc-900 cursor-pointer ${p.span ?? ''}`}
            >
              <img
                src={p.src}
                alt={p.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <div className="absolute inset-x-0 bottom-0 p-5 md:p-6 flex items-end justify-end">
                <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <ArrowUpRight size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between mt-16 pt-10 border-t border-white/10 gap-6">
          <p className="text-white/60 max-w-md">
            Each project is engineered to <span className="text-white font-semibold">stop the scroll</span> and drive real results.
          </p>
          <a
            href="#contact"
            className="group inline-flex items-center gap-3 text-lg font-semibold"
          >
            Want yours next?
            <span className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center group-hover:rotate-45 transition-transform">
              <ArrowUpRight size={18} />
            </span>
          </a>
        </div>
      </div>

      {lightbox && (
        <Lightbox
          src={lightbox.src}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </section>
  );
};

export default Gallery;
