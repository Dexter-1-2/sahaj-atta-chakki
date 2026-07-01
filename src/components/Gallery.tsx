import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SafeImage from "./SafeImage";
import { galleryImages } from "../data/content";

const spanClass = (span?: string) => {
  if (span === "wide") return "sm:col-span-2";
  return "";
};

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  const close = () => setActive(null);
  const next = () => setActive((a) => (a === null ? a : (a + 1) % galleryImages.length));
  const prev = () => setActive((a) => (a === null ? a : (a - 1 + galleryImages.length) % galleryImages.length));

  return (
    <section id="gallery" className="py-24 md:py-32 bg-beige/40 dark:bg-ink transition-colors">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Inside Our Mill"
          title="A glimpse of where your flour is made"
          description="From golden fields to the grinding room — see the care behind every bag."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryImages.map((img, i) => (
            <motion.button
              key={img.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, delay: (i % 3) * 0.08 }}
              onClick={() => setActive(i)}
              className={`relative group overflow-hidden rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 shadow-sm hover:shadow-xl transition-shadow ${spanClass(img.span)}`}
            >
              <div className="w-full aspect-[3/4] overflow-hidden">
                <SafeImage src={img.src} alt={img.alt} className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent px-4 py-3">
                <span className="text-cream text-xs font-semibold tracking-wide">{img.category}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-ink/95 flex items-center justify-center p-5"
            onClick={close}
          >
            <button onClick={close} className="absolute top-6 right-6 text-cream/80 hover:text-cream" aria-label="Close">
              <X size={32} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-3 md:left-8 text-cream/80 hover:text-cream"
              aria-label="Previous image"
            >
              <ChevronLeft size={36} />
            </button>
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-3xl w-full"
            >
              <SafeImage src={galleryImages[active].src} alt={galleryImages[active].alt} className="w-full max-h-[80vh] object-contain rounded-2xl" />
              <p className="text-cream/80 text-center mt-4 text-sm">{galleryImages[active].category}</p>
            </motion.div>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-3 md:right-8 text-cream/80 hover:text-cream"
              aria-label="Next image"
            >
              <ChevronRight size={36} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
