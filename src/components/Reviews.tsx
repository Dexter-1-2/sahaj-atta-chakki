import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { testimonials } from "../data/content";

export default function Reviews() {
  return (
    <section id="reviews" className="py-24 md:py-32 bg-cream dark:bg-ink transition-colors">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="Customer Voices" title="What our neighbours say" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 p-8 shadow-sm hover:shadow-xl transition-shadow relative"
            >
              <Quote className="absolute top-6 right-7 text-wheat/20" size={40} />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={16} className="text-wheat fill-wheat" />
                ))}
              </div>
              <p className="text-ink dark:text-cream/90 font-display text-lg leading-relaxed mb-6 text-balance">"{t.quote}"</p>
              <div>
                <p className="font-semibold text-ink dark:text-cream text-sm">{t.name}</p>
                <p className="text-stone dark:text-cream/55 text-xs">{t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
