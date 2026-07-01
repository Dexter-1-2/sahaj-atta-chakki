import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Wheat, Phone, MessageCircle } from "lucide-react";
import SafeImage from "./SafeImage";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative min-h-screen flex items-end overflow-hidden bg-ink">
      <motion.div style={{ y }} className="absolute inset-0">
        <SafeImage
          src="/images/hero/wheat-grains.jpg"
          alt="Golden wheat grains with ears of wheat at Sahaj Atta Chakki"
          loading="eager"
          className="w-full h-[120%] object-cover"
        />
      </motion.div>

      {/* overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
      <div className="absolute inset-0 grain-texture" />

      {/* floating flour particles */}
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="animate-drift absolute rounded-full bg-cream/70 blur-[1px]"
          style={{
            left: `${(i * 137) % 100}%`,
            width: `${4 + (i % 4) * 2}px`,
            height: `${4 + (i % 4) * 2}px`,
            animationDelay: `${i * 1.1}s`,
            animationDuration: `${10 + (i % 5) * 2}s`,
          }}
        />
      ))}

      <motion.div style={{ opacity }} className="relative z-10 w-full max-w-7xl mx-auto px-5 md:px-8 pb-20 md:pb-28 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-7"
        >
          <Wheat size={16} className="text-wheat-light" />
          <span className="text-cream text-xs md:text-sm font-semibold tracking-wide">100% Purity • Freshly Ground • Trusted Quality</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-deva text-cream text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[1.05] mb-5 text-balance"
        >
          सहज आटा चक्की
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.22 }}
          className="font-display text-wheat-light text-xl sm:text-2xl md:text-3xl font-medium mb-6 max-w-2xl text-balance"
        >
          100% Pure Fresh Flour &amp; Professional Grinding Services
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.32 }}
          className="text-cream/80 text-base md:text-lg max-w-xl leading-relaxed mb-10"
        >
          Experience the freshness of hygienically processed flour made from carefully selected grains. We provide premium-quality flour and reliable grinding services with modern machinery and traditional care.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="flex flex-wrap items-center gap-4"
        >
          <a
            href="#products"
            className="group relative overflow-hidden inline-flex items-center gap-2 bg-wheat hover:bg-wheat-dark text-ink font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-wheat/30 transition-colors"
          >
            <Wheat size={18} /> View Products
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 glass hover:bg-white/20 text-cream font-semibold px-7 py-3.5 rounded-full transition-colors"
          >
            <Phone size={18} /> Contact Us
          </a>
          <a
            href="https://wa.me/919711186986"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-leaf hover:bg-leaf-dark text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-leaf/30 transition-colors"
          >
            <MessageCircle size={18} /> Order on WhatsApp
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 w-6 h-10 rounded-full border-2 border-cream/40 flex items-start justify-center p-1.5"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-cream/70" />
      </motion.div>
    </section>
  );
}
