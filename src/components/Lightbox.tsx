import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

type LightboxProps = {
  src: string;
  alt: string;
  onClose: () => void;
};

const Lightbox = ({ src, alt, onClose }: LightboxProps) => {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10"
        onClick={onClose}
      >
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />

        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ delay: 0.15 }}
          onClick={onClose}
          className="absolute top-6 right-6 z-[110] w-12 h-12 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors cursor-pointer"
          aria-label="Close"
        >
          <X size={22} />
        </motion.button>

        <motion.img
          src={src}
          alt={alt}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.85 }}
          transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative z-[105] max-w-full max-h-full object-contain rounded-xl shadow-2xl"
        />
      </motion.div>
    </AnimatePresence>
  );
};

export default Lightbox;
