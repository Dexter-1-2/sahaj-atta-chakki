import { motion } from "framer-motion";
import ChakkiWheel from "./ChakkiWheel";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  light?: boolean;
  align?: "center" | "left";
}

export default function SectionHeading({ eyebrow, title, description, light = false, align = "center" }: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex flex-col ${alignment} max-w-2xl mb-12 md:mb-16`}
    >
      <div className={`flex items-center gap-2 mb-4 ${light ? "text-wheat-light" : "text-leaf"}`}>
        <ChakkiWheel size={20} spinning={false} />
        <span className="font-body font-semibold tracking-[0.2em] text-xs uppercase">{eyebrow}</span>
      </div>
      <h2 className={`font-display font-semibold text-3xl sm:text-4xl md:text-5xl text-balance leading-tight ${light ? "text-cream" : "text-ink"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${light ? "text-cream/75" : "text-stone"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
