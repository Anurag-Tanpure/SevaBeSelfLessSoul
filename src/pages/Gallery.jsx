import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import AnimatedSection from '../components/AnimatedSection';
import { galleryImages } from '../data/content';
import { getImages } from '../utils/imageLoader';

const MotionButton = motion.button;
const MotionImg = motion.img;
const MotionDiv = motion.div;

const Gallery = () => {
  const [selected, setSelected] = useState(null);
  const images = getImages(galleryImages);

  return (
    <div className="space-y-10 pb-16">
      <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-10 shadow-lg backdrop-blur">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-brand-secondary">
          Memories
        </p>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">
          Glimpses of Seva celebrations
        </h1>
        <p className="mt-4 text-slate-600">
          Every smile, every hug, and every distribution drive is captured as a reminder
          that kindness looks vibrant.
        </p>
      </AnimatedSection>

      <AnimatedSection className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-inner backdrop-blur">
        <div className="grid gap-4 md:grid-cols-3">
          {images.map((src, index) => (
            <MotionButton
              key={src}
              type="button"
              onClick={() => setSelected(src)}
              whileHover={{ scale: 1.02 }}
              className={`group overflow-hidden rounded-2xl border border-white/70 ${
                index % 5 === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <MotionImg
                src={src}
                alt={`Gallery visual ${index + 1}`}
                className="h-60 w-full object-cover transition duration-500 group-hover:scale-110"
                loading="lazy"
              />
            </MotionButton>
          ))}
        </div>
      </AnimatedSection>

      <AnimatePresence>
        {selected && (
          <MotionDiv
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <MotionImg
              src={selected}
              alt="Selected gallery visual"
              className="max-h-[80vh] max-w-4xl rounded-3xl border border-white/30 object-contain shadow-2xl"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
            />
          </MotionDiv>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;

