import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Zap, SprayCan, Wheat, BadgeCheck } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SafeImage from "./SafeImage";
import ChakkiWheel from "./ChakkiWheel";

const perks = [
  { icon: Zap, label: "Fast Service" },
  { icon: SprayCan, label: "Clean Processing" },
  { icon: Wheat, label: "Fresh Grinding" },
  { icon: BadgeCheck, label: "High Quality" },
];

function Counter({ value }: { value: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 900;
    const step = (ts: number, startTs?: number) => {
      const s = startTs ?? ts;
      const progress = Math.min((ts - s) / duration, 1);
      setN(Math.floor(progress * value));
      if (progress < 1) requestAnimationFrame((t) => step(t, s));
      else setN(value);
    };
    requestAnimationFrame((t) => step(t));
    return () => setN(start);
  }, [inView, value]);

  return <span ref={ref}>{n}</span>;
}

export default function GrindingService() {
  return (
    <section id="grinding" className="py-24 md:py-32 bg-ink relative overflow-hidden">
      <div className="absolute inset-0">
        <SafeImage
          src="https://images.unsplash.com/photo-1622037022824-0c71d511ad79?auto=format&fit=crop&w=2000&q=80"
          alt="Grinding stones at the mill"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/95 to-ink" />
      </div>

      <ChakkiWheel size={260} className="absolute -right-16 -top-16 text-wheat/10" />

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <SectionHeading
          eyebrow="Bring Your Own Grain"
          title="Professional Flour Grinding Service"
          description="Bring your own grains and get them freshly ground using modern hygienic machines."
          light
        />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 glass-dark rounded-3xl p-8 md:p-10 flex flex-col items-center justify-center text-center"
          >
            <span className="text-wheat-light text-sm font-semibold tracking-[0.2em] uppercase mb-3">Grinding Charges</span>
            <div className="font-display font-bold text-6xl md:text-7xl text-cream mb-2">
              ₹<Counter value={5} /><span className="text-2xl text-cream/60">/kg</span>
            </div>
            <p className="text-wheat-light flex items-center gap-1 text-sm font-medium">★ Only ₹5 per kg, no hidden charges</p>
          </motion.div>

          <div className="lg:col-span-3 grid grid-cols-2 gap-5">
            {perks.map((p, i) => (
              <motion.div
                key={p.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass-dark rounded-2xl p-6 flex flex-col items-center justify-center text-center gap-3"
              >
                <p.icon size={28} className="text-wheat-light" strokeWidth={1.75} />
                <span className="text-cream font-medium text-sm">{p.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
