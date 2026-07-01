import { motion } from "framer-motion";
import { Wheat, Leaf, Award, Settings, SprayCan, Heart, type LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { trustFeatures } from "../data/content";

const iconMap: Record<string, LucideIcon> = { Wheat, Leaf, Award, Settings, SprayCan, Heart };

export default function TrustSection() {
  return (
    <section className="py-24 md:py-32 bg-cream dark:bg-ink transition-colors">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Why families trust us"
          title="Quality you can taste in every roti"
          description="From the field to your kitchen, every step is built around purity, freshness and care."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {trustFeatures.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                whileHover={{ y: -8 }}
                className="group relative rounded-3xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 p-7 md:p-8 shadow-sm hover:shadow-xl hover:shadow-wheat/10 transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-wheat/15 dark:bg-wheat/20 flex items-center justify-center mb-5 group-hover:bg-wheat group-hover:scale-110 transition-all duration-300">
                  <Icon size={26} className="text-wheat-dark group-hover:text-white transition-colors" strokeWidth={1.75} />
                </div>
                <h3 className="font-display font-semibold text-lg md:text-xl text-ink dark:text-cream mb-2">{f.title}</h3>
                <p className="text-stone dark:text-cream/65 text-sm leading-relaxed">{f.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
