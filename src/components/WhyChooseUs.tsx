import { motion } from "framer-motion";
import { Wheat, Sparkles, IndianRupee, Cog, BadgeCheck, ShieldCheck, type LucideIcon } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { whyChooseUs } from "../data/content";

const iconMap: Record<string, LucideIcon> = { Wheat, Sparkles, IndianRupee, Cog, BadgeCheck, ShieldCheck };

export default function WhyChooseUs() {
  return (
    <section className="py-24 md:py-32 bg-cream dark:bg-ink transition-colors">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading eyebrow="Our Promise" title="Why Choose Sahaj Atta Chakki" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {whyChooseUs.map((f, i) => {
            const Icon = iconMap[f.icon];
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ scale: 1.06, rotate: -1 }}
                className="flex flex-col items-center text-center gap-3 rounded-2xl bg-white dark:bg-white/5 border border-black/5 dark:border-white/10 p-5 md:p-6"
              >
                <div className="w-12 h-12 rounded-full bg-leaf/10 dark:bg-leaf/20 flex items-center justify-center">
                  <Icon size={22} className="text-leaf" strokeWidth={1.75} />
                </div>
                <span className="font-display font-semibold text-sm md:text-base text-ink dark:text-cream">{f.title}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
