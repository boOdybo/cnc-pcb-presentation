import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X } from 'lucide-react';

interface InteractiveImageProps {
  src: string;
  alt: string;
  caption?: string;
}

export function InteractiveImage({ src, alt, caption }: InteractiveImageProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.div 
        className="img-container relative group cursor-pointer flex-1 h-full min-h-[300px] flex items-center justify-center"
        onClick={() => setIsOpen(true)}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <img src={src} alt={alt} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity" />
        
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="p-4 rounded-full flex items-center gap-2 font-bold shadow-lg"
            style={{ background: 'var(--accent)', color: 'white' }}>
            <ZoomIn size={24} /> تكبير الصورة
          </div>
        </div>

        {caption && (
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <p className="text-white text-lg font-bold drop-shadow-md">{caption}</p>
          </div>
        )}
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-8"
            onClick={() => setIsOpen(false)}
          >
            <button className="absolute top-8 right-8 text-white bg-white/10 hover:bg-white/20 p-3 rounded-full backdrop-blur-md transition-colors">
              <X size={32} />
            </button>
            <motion.img 
              src={src} 
              alt={alt}
              className="max-w-full max-h-full rounded-xl shadow-2xl object-contain"
              initial={{ scale: 0.8, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
